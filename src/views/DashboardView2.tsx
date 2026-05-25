'use client'

import { VehiculoDB } from '@/controllers/VehiculoController'

const marcasModelos: Record<string, Record<string, number>> = {
  Toyota: {
    Corolla: 1800,
    Hilux: 2400,
  },
  Subaru: {
    'WRX STI': 2000,
    Impreza: 2000,
  },
  Hyundai: {
    'Grand i10': 1200,
    Accent: 1400,
  },
  Ford: {
    Mustang: 5000,
    F150: 3500,
  },
  Honda: {
    Civic: 2000,
    CR_V: 2400,
  },
}

interface DashboardViewProps {
  usuario: { id: string; email: string } | null
  vehiculos: VehiculoDB[]
  marca: string
  modelo: string
  anio: string
  tipo: string
  kilometraje: string
  enviando: boolean
  error: string
  onMarcaChange: (marca: string) => void
  onModeloChange: (modelo: string) => void
  onAnioChange: (anio: string) => void
  onTipoChange: (tipo: string) => void
  onKilometrajeChange: (km: string) => void
  onSubmitVehiculo: (e: React.FormEvent) => void
  onLogout: () => void
  reconstructFicha: (v: VehiculoDB) => any
}

export default function DashboardView({
  usuario,
  vehiculos,
  marca,
  modelo,
  anio,
  tipo,
  kilometraje,
  enviando,
  error,
  onMarcaChange,
  onModeloChange,
  onAnioChange,
  onTipoChange,
  onKilometrajeChange,
  onSubmitVehiculo,
  onLogout,
  reconstructFicha,
}: DashboardViewProps) {
  const marcasDisponibles = Object.keys(marcasModelos)
  const modelosDisponibles = marca ? Object.keys(marcasModelos[marca]) : []

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Dashboard - {usuario?.email}</h1>
        <button
          onClick={onLogout}
          style={{
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer',
          }}
        >
          Cerrar Sesión
        </button>
      </div>

      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px', marginBottom: '20px' }}>
        <h3>Registrar Vehículo</h3>

        {error && (
          <div style={{ color: 'red', marginBottom: '10px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '3px' }}>
            {error}
          </div>
        )}

        <form onSubmit={onSubmitVehiculo}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Marca:</label>
            <select
              value={marca}
              onChange={(e) => {
                onMarcaChange(e.target.value)
                onModeloChange('')
              }}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            >
              <option value="">Seleccionar marca</option>
              {marcasDisponibles.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Modelo:</label>
            <select
              value={modelo}
              onChange={(e) => onModeloChange(e.target.value)}
              disabled={!marca}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box', opacity: !marca ? 0.5 : 1 }}
            >
              <option value="">Seleccionar modelo</option>
              {modelosDisponibles.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Año:</label>
            <input
              type="number"
              value={anio}
              onChange={(e) => onAnioChange(e.target.value)}
              min="1900"
              max={new Date().getFullYear()}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Tipo:</label>
            <select
              value={tipo}
              onChange={(e) => onTipoChange(e.target.value)}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            >
              <option value="0km">0km</option>
              <option value="usado">Usado</option>
            </select>
          </div>

          {tipo === 'usado' && (
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Kilometraje Actual:</label>
              <input
                type="number"
                value={kilometraje}
                onChange={(e) => onKilometrajeChange(e.target.value)}
                min="0"
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: enviando ? 'not-allowed' : 'pointer',
              opacity: enviando ? 0.6 : 1,
            }}
          >
            {enviando ? 'Registrando...' : 'Registrar Vehículo'}
          </button>
        </form>
      </div>

      <div>
        <h3>Mis Vehículos ({vehiculos.length})</h3>
        {vehiculos.length === 0 ? (
          <p>No hay vehículos registrados</p>
        ) : (
          <div>
            {vehiculos.map((vehiculoData) => {
              const ficha = reconstructFicha(vehiculoData)

              return (
                <div
                  key={vehiculoData.id}
                  style={{
                    border: '1px solid #ddd',
                    padding: '15px',
                    marginBottom: '10px',
                    borderRadius: '5px',
                    backgroundColor: '#f9f9f9',
                  }}
                >
                  <p>
                    <strong>Marca:</strong> {ficha.marca}
                  </p>
                  <p>
                    <strong>Modelo:</strong> {ficha.modelo}
                  </p>
                  <p>
                    <strong>Año:</strong> {ficha.anio}
                  </p>
                  <p>
                    <strong>Cilindrada:</strong> {ficha.cilindrada}
                  </p>
                  {ficha.condicion && (
                    <p>
                      <strong>Condición:</strong> {ficha.condicion}
                    </p>
                  )}
                  {ficha.kilometrajeActual !== undefined && (
                    <p>
                      <strong>Kilometraje:</strong> {ficha.kilometrajeActual} km
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
