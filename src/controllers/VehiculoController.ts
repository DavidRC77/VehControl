import VehiculoFactory from '@/models/VehiculoFactory'
import { createClient } from '@/utils/supabase/client'

export interface VehiculoDB {
  id: string
  marca: string
  modelo: string
  anio: number
  cilindrada: number
  tipo: string
  kilometrajeActual: number | null
  matricula: string
  usuario_id: string
}

export class VehiculoController {
  private factory = new VehiculoFactory()
  private supabase = createClient()

  crearVehiculo(
    tipo: string,
    marca: string,
    modelo: string,
    anio: number,
    cilindrada: number,
    kilometraje: number
  ) {
    return this.factory.crearVehiculo(tipo, marca, modelo, anio, cilindrada, kilometraje)
  }

  async guardarVehiculo(
    tipo: string,
    marca: string,
    modelo: string,
    anio: number,
    cilindrada: number,
    kilometraje: number,
    matricula: string,
    usuarioId: string
  ) {
    const vehiculoInstancia = this.crearVehiculo(tipo, marca, modelo, anio, cilindrada, kilometraje)
    const ficha = vehiculoInstancia.obtenerFichaTecnica()

    const { data, error } = await this.supabase.from('vehiculos').insert({
      marca: ficha.marca,
      modelo: ficha.modelo,
      anio: ficha.anio,
      cilindrada: ficha.cilindrada,
      tipo: tipo,
      kilometraje: ficha.kilometrajeActual || null,
      matricula: matricula,
      usuario_id: usuarioId,
    })

    return { data, error }
  }

  async obtenerVehiculos(usuarioId: string): Promise<VehiculoDB[]> {
    const { data, error } = await this.supabase
      .from('vehiculos')
      .select('*')
      .eq('usuario_id', usuarioId)

    if (error) {
      console.error('Error al cargar vehículos:', error)
      return []
    }

    return (data || []).map((item: any) => ({
      ...item,
      id: String(item.id).trim(),
      kilometrajeActual: item.kilometraje,
    })) as VehiculoDB[]
  }

  reconstruirVehiculo(vehiculoData: VehiculoDB) {
    return this.factory.crearVehiculo(
      vehiculoData.tipo,
      vehiculoData.marca,
      vehiculoData.modelo,
      vehiculoData.anio,
      vehiculoData.cilindrada,
      vehiculoData.kilometrajeActual || 0
    )
  }

  async eliminarVehiculo(vehiculoId: string) {
    const { data, error } = await this.supabase
      .from('vehiculos')
      .delete()
      .eq('id', vehiculoId)

    return { data, error }
  }

  async actualizarVehiculo(
    vehiculoId: string,
    tipo: string,
    marca: string,
    modelo: string,
    anio: number,
    cilindrada: number,
    kilometraje: number,
    matricula: string
  ) {
    const vehiculoInstancia = this.crearVehiculo(tipo, marca, modelo, anio, cilindrada, kilometraje)
    const ficha = vehiculoInstancia.obtenerFichaTecnica()

    const { data, error } = await this.supabase
      .from('vehiculos')
      .update({
        marca: ficha.marca,
        modelo: ficha.modelo,
        anio: ficha.anio,
        cilindrada: ficha.cilindrada,
        tipo: tipo,
        kilometraje: ficha.kilometrajeActual || null,
        matricula: matricula,
      })
      .eq('id', vehiculoId)

    return { data, error }
  }
}

