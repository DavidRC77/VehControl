'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import DashboardView from '@/views/DashboardView'
import { AuthController } from '@/controllers/AuthController'
import { VehiculoController, VehiculoDB } from '@/controllers/VehiculoController'

interface MarcaAPI {
  Make_ID: number
  Make_Name: string
}

interface ModeloAPI {
  Model_ID: number
  Model_Name: string
}

interface AnoAPI {
  Model_Year: string
}

export default function DashboardPage() {
  const router = useRouter()
  const authController = new AuthController()
  const vehiculoController = new VehiculoController()

  const [usuario, setUsuario] = useState<{ id: string; email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [vehiculos, setVehiculos] = useState<VehiculoDB[]>([])

  const [marcas, setMarcas] = useState<MarcaAPI[]>([])
  const [modelos, setModelos] = useState<ModeloAPI[]>([])
  const [anos, setAnos] = useState<AnoAPI[]>([])
  const [loadingMarcas, setLoadingMarcas] = useState(false)
  const [loadingModelos, setLoadingModelos] = useState(false)
  const [loadingAnos, setLoadingAnos] = useState(false)

  const [modalAbierto, setModalAbierto] = useState(false)
  const [vehiculoExpandido, setVehiculoExpandido] = useState<string | null>(null)
  const [vehiculoEditando, setVehiculoEditando] = useState<VehiculoDB | null>(null)
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [anio, setAnio] = useState('')
  const [tipo, setTipo] = useState('0km')
  const [cilindrada, setCilindrada] = useState('')
  const [matricula, setMatricula] = useState('')
  const [kilometraje, setKilometraje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')

  const cargarMarcas = async () => {
    setLoadingMarcas(true)
    try {
      const response = await fetch('/api/vehiculos/marcas')
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const data = await response.json()
      if (data && data.Results && Array.isArray(data.Results)) {
        setMarcas(data.Results)
      }
    } catch (err) {
      console.error('Error al cargar marcas:', err)
      setMarcas([])
    } finally {
      setLoadingMarcas(false)
    }
  }

  const cargarModelos = async (nombreMarca: string) => {
    if (!nombreMarca) {
      setModelos([])
      return
    }
    setLoadingModelos(true)
    try {
      const response = await fetch(`/api/vehiculos/modelos?marca=${encodeURIComponent(nombreMarca)}`)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const data = await response.json()
      if (data && data.Results && Array.isArray(data.Results)) {
        setModelos(data.Results)
      }
    } catch (err) {
      console.error('Error al cargar modelos:', err)
      setModelos([])
    } finally {
      setLoadingModelos(false)
    }
  }

  const cargarAnos = async (nombreMarca: string, nombreModelo: string) => {
    if (!nombreMarca || !nombreModelo) {
      setAnos([])
      return
    }
    setLoadingAnos(true)
    try {
      const response = await fetch(`/api/vehiculos/anos?marca=${encodeURIComponent(nombreMarca)}&modelo=${encodeURIComponent(nombreModelo)}`)
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const data = await response.json()
      if (data && data.Results && Array.isArray(data.Results)) {
        setAnos(data.Results)
      }
    } catch (err) {
      console.error('Error al cargar anos:', err)
      setAnos([])
    } finally {
      setLoadingAnos(false)
    }
  }

  const cargarVehiculos = async (usuarioId: string) => {
    try {
      const data = await vehiculoController.obtenerVehiculos(usuarioId)
      setVehiculos(data)
    } catch (err) {
      console.error('Error al cargar:', err)
    }
  }

  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const session = await authController.getSession()

        if (!session) {
          router.push('/login')
        } else {
          setUsuario({ id: session.user.id, email: session.user.email || '' })
          await cargarVehiculos(session.user.id)
          await cargarMarcas()
        }
      } catch (err) {
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    verificarSesion()
  }, [router])

  const handleAbrirModal = () => {
    setModalAbierto(true)
    setError('')
  }

  const handleCerrarModal = () => {
    setModalAbierto(false)
    setMarca('')
    setModelo('')
    setAnio('')
    setCilindrada('')
    setMatricula('')
    setKilometraje('')
    setTipo('0km')
    setError('')
    setVehiculoEditando(null)
  }

  const handleLogout = async () => {
    await authController.signOut()
    router.push('/login')
  }

  const handleEliminarVehiculo = async (vehiculoId: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar este vehículo?')) {
      try {
        const { error } = await vehiculoController.eliminarVehiculo(vehiculoId)
        if (error) {
          alert('Error al eliminar vehículo')
        } else {
          await cargarVehiculos(usuario?.id || '')
          setVehiculoExpandido(null)
        }
      } catch (err) {
        alert('Error al eliminar vehículo')
      }
    }
  }

  const handleEditarVehiculo = (vehiculo: VehiculoDB) => {
    setVehiculoEditando(vehiculo)
    setMarca(vehiculo.marca)
    setModelo(vehiculo.modelo)
    setAnio(vehiculo.anio.toString())
    setTipo(vehiculo.tipo)
    setKilometraje(vehiculo.kilometrajeActual?.toString() || '')
    setCilindrada(vehiculo.cilindrada.toString())
    setMatricula(vehiculo.matricula)
    setModalAbierto(true)
    cargarModelos(vehiculo.marca)
    cargarAnos(vehiculo.marca, vehiculo.modelo)
  }

  const handleRegistrarVehiculo = async (e: React.FormEvent) => {
    e.preventDefault()
    setEnviando(true)
    setError('')

    try {
      const cilindradaNum = parseInt(cilindrada || '0')
      const anioNum = parseInt(anio || '2026')
      const kilometrajeNum = parseInt(kilometraje || '0')

      if (!marca || !modelo || !anio || !cilindrada || !matricula) {
        setError('Por favor completa todos los campos')
        return
      }

      if (!usuario?.id) {
        setError('Usuario no autenticado')
        return
      }

      const matriculaExistente = vehiculos.some(v => 
        v.matricula.toUpperCase() === matricula.toUpperCase() && 
        v.id !== vehiculoEditando?.id
      )

      if (matriculaExistente) {
        setError('Esta matrícula ya está registrada')
        return
      }

      const { error } = vehiculoEditando
        ? await vehiculoController.actualizarVehiculo(
            vehiculoEditando.id,
            tipo,
            marca,
            modelo,
            anioNum,
            cilindradaNum,
            kilometrajeNum,
            matricula
          )
        : await vehiculoController.guardarVehiculo(tipo, marca, modelo, anioNum, cilindradaNum, kilometrajeNum, matricula, usuario.id)

      if (error) {
        setError('Error al guardar vehículo')
      } else {
        await cargarVehiculos(usuario.id)
        handleCerrarModal()
        setVehiculoEditando(null)
      }
    } catch (err) {
      setError('Error inesperado')
    } finally {
      setEnviando(false)
    }
  }

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando...</div>
  }

  const handleMarcaChange = (nuevaMarca: string) => {
    setMarca(nuevaMarca)
    setModelo('')
    setAnio('')
    setAnos([])
    if (nuevaMarca) {
      cargarModelos(nuevaMarca)
    } else {
      setModelos([])
    }
  }

  const handleModeloChange = (nuevoModelo: string) => {
    setModelo(nuevoModelo)
    setAnio('')
    if (nuevoModelo && marca) {
      cargarAnos(marca, nuevoModelo)
    } else {
      setAnos([])
    }
  }

  return (
    <DashboardView
      usuario={usuario}
      vehiculos={vehiculos}
      marcas={marcas}
      modelos={modelos}
      anos={anos}
      loadingMarcas={loadingMarcas}
      loadingModelos={loadingModelos}
      loadingAnos={loadingAnos}
      marca={marca}
      modelo={modelo}
      anio={anio}
      tipo={tipo}
      cilindrada={cilindrada}
      matricula={matricula}
      kilometraje={kilometraje}
      enviando={enviando}
      error={error}
      onMarcaChange={handleMarcaChange}
      onModeloChange={handleModeloChange}
      onAnioChange={setAnio}
      onTipoChange={setTipo}
      onCilindradaChange={setCilindrada}
      onMatriculaChange={setMatricula}
      onKilometrajeChange={setKilometraje}
      onSubmitVehiculo={handleRegistrarVehiculo}
      onLogout={handleLogout}
      modalAbierto={modalAbierto}
      onAbrirModal={handleAbrirModal}
      onCerrarModal={handleCerrarModal}
      vehiculoExpandido={vehiculoExpandido}
      onToggleVehiculo={(id: string) => setVehiculoExpandido(String(vehiculoExpandido) === String(id) ? null : String(id))}
      onEliminarVehiculo={handleEliminarVehiculo}
      onEditarVehiculo={handleEditarVehiculo}
      vehiculoEditando={vehiculoEditando}
      reconstructFicha={(v: VehiculoDB) => vehiculoController.reconstruirVehiculo(v).obtenerFichaTecnica()}
    />
  )
}
