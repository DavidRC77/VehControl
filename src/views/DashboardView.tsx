'use client'

import { VehiculoDB } from '@/controllers/VehiculoController'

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

interface DashboardViewProps {
  usuario: { id: string; email: string } | null
  vehiculos: VehiculoDB[]
  marcas: MarcaAPI[]
  modelos: ModeloAPI[]
  anos: AnoAPI[]
  loadingMarcas: boolean
  loadingModelos: boolean
  loadingAnos: boolean
  marca: string
  modelo: string
  anio: string
  tipo: string
  cilindrada: string
  matricula: string
  kilometraje: string
  enviando: boolean
  error: string
  modalAbierto: boolean
  vehiculoExpandido: string | null
  vehiculoEditando: VehiculoDB | null
  onMarcaChange: (marca: string) => void
  onModeloChange: (modelo: string) => void
  onAnioChange: (anio: string) => void
  onTipoChange: (tipo: string) => void
  onCilindradaChange: (cilindrada: string) => void
  onMatriculaChange: (matricula: string) => void
  onKilometrajeChange: (km: string) => void
  onSubmitVehiculo: (e: React.FormEvent) => void
  onAbrirModal: () => void
  onCerrarModal: () => void
  onToggleVehiculo: (id: string) => void
  onEliminarVehiculo: (id: string) => void
  onEditarVehiculo: (vehiculo: VehiculoDB) => void
  onLogout: () => void
  reconstructFicha: (v: VehiculoDB) => any
}

export default function DashboardView({
  usuario,
  vehiculos,
  marcas,
  modelos,
  anos,
  loadingMarcas,
  loadingModelos,
  loadingAnos,
  marca,
  modelo,
  anio,
  tipo,
  cilindrada,
  matricula,
  kilometraje,
  enviando,
  error,
  modalAbierto,
  vehiculoExpandido,
  vehiculoEditando,
  onMarcaChange,
  onModeloChange,
  onAnioChange,
  onTipoChange,
  onCilindradaChange,
  onMatriculaChange,
  onKilometrajeChange,
  onSubmitVehiculo,
  onAbrirModal,
  onCerrarModal,
  onToggleVehiculo,
  onEliminarVehiculo,
  onEditarVehiculo,
  onLogout,
  reconstructFicha,
}: DashboardViewProps) {

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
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

      <button
        onClick={onAbrirModal}
        style={{
          padding: '12px 24px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '3px',
          cursor: 'pointer',
          fontSize: '16px',
          marginBottom: '30px',
        }}
      >
        + Registrar Vehículo
      </button>

      {modalAbierto && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={onCerrarModal}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '8px',
              maxWidth: '500px',
              width: '90%',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>{vehiculoEditando ? 'Editar Vehículo' : 'Registrar Vehículo'}</h2>
              <button
                onClick={onCerrarModal}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#666',
                }}
              >
                ×
              </button>
            </div>

            {error && (
              <div style={{ color: 'red', marginBottom: '15px', padding: '12px', backgroundColor: '#ffe6e6', borderRadius: '3px' }}>
                {error}
              </div>
            )}

            <form onSubmit={onSubmitVehiculo}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Marca:</label>
                <select
                  value={marca}
                  onChange={(e) => onMarcaChange(e.target.value)}
                  disabled={loadingMarcas}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', opacity: loadingMarcas ? 0.5 : 1 }}
                >
                  <option value="">{loadingMarcas ? 'Cargando marcas...' : 'Seleccionar marca'}</option>
                  {marcas && marcas.length > 0 && marcas.map((m, idx) => (
                    <option key={m.Make_ID || `marca-${idx}`} value={m.Make_Name}>
                      {m.Make_Name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Modelo:</label>
                <select
                  value={modelo}
                  onChange={(e) => onModeloChange(e.target.value)}
                  disabled={!marca || loadingModelos}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', opacity: !marca || loadingModelos ? 0.5 : 1 }}
                >
                  <option value="">{loadingModelos ? 'Cargando modelos...' : 'Seleccionar modelo'}</option>
                  {modelos && modelos.length > 0 && modelos.map((m, idx) => (
                    <option key={m.Model_ID || `modelo-${idx}`} value={m.Model_Name}>
                      {m.Model_Name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Año:</label>
                <select
                  value={anio}
                  onChange={(e) => onAnioChange(e.target.value)}
                  disabled={!modelo || loadingAnos}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', opacity: !modelo || loadingAnos ? 0.5 : 1 }}
                >
                  <option value="">{loadingAnos ? 'Cargando años...' : 'Seleccionar año'}</option>
                  {anos && anos.length > 0 && anos.map((a, idx) => (
                    <option key={a.Model_Year || `ano-${idx}`} value={a.Model_Year}>
                      {a.Model_Year}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Cilindrada (cc):</label>
                <input
                  type="number"
                  value={cilindrada}
                  onChange={(e) => onCilindradaChange(e.target.value)}
                  min="0"
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Matrícula:</label>
                <input
                  type="text"
                  value={matricula}
                  onChange={(e) => onMatriculaChange(e.target.value.toUpperCase())}
                  placeholder="Ej: ABC-123"
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Tipo:</label>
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
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Kilometraje Actual:</label>
                  <input
                    type="number"
                    value={kilometraje}
                    onChange={(e) => onKilometrajeChange(e.target.value)}
                    min="0"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  />
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={onCerrarModal}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#ccc',
                    color: '#333',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: 'pointer',
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={enviando}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: enviando ? 'not-allowed' : 'pointer',
                    opacity: enviando ? 0.6 : 1,
                  }}
                >
                  {enviando ? 'Guardando...' : vehiculoEditando ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <h2>Mis Vehículos ({vehiculos.length})</h2>
      {vehiculos.length === 0 ? (
        <p style={{ color: '#666', fontSize: '16px' }}>No hay vehículos registrados</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {vehiculos.map((vehiculoData) => {
            const ficha = reconstructFicha(vehiculoData)
            const isExpanded = vehiculoExpandido === vehiculoData.id

            return (
              <div
                key={vehiculoData.id}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s',
                  overflow: 'hidden',
                }}
              >
                <div
                  onClick={() => onToggleVehiculo(vehiculoData.id)}
                  style={{
                    padding: '20px',
                    cursor: 'pointer',
                    backgroundColor: isExpanded ? '#f0f0f0' : '#fff',
                    transition: 'background-color 0.2s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>Marca:</p>
                      <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#333' }}>
                        {ficha.marca}
                      </p>
                    </div>
                    <div style={{ flex: 1, textAlign: 'right' }}>
                      <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>Modelo:</p>
                      <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#333' }}>
                        {ficha.modelo}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>Año:</p>
                      <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#333' }}>
                        {ficha.anio}
                      </p>
                    </div>
                    <div style={{ flex: 1, textAlign: 'right' }}>
                      <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>Matrícula:</p>
                      <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#333' }}>
                        {vehiculoData.matricula}
                      </p>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ borderTop: '1px solid #ddd', padding: '20px', backgroundColor: '#fafafa' }}>
                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
                      <p style={{ margin: '8px 0' }}>
                        <strong>Marca:</strong> {ficha.marca}
                      </p>
                      <p style={{ margin: '8px 0' }}>
                        <strong>Modelo:</strong> {ficha.modelo}
                      </p>
                      <p style={{ margin: '8px 0' }}>
                        <strong>Año:</strong> {ficha.anio}
                      </p>
                      <p style={{ margin: '8px 0' }}>
                        <strong>Cilindrada:</strong> {ficha.cilindrada} cc
                      </p>
                      {ficha.condicion && (
                        <p style={{ margin: '8px 0' }}>
                          <strong>Condición:</strong> {ficha.condicion}
                        </p>
                      )}
                      {ficha.kilometrajeActual !== undefined && ficha.kilometrajeActual !== null && (
                        <p style={{ margin: '8px 0' }}>
                          <strong>Kilometraje:</strong> {ficha.kilometrajeActual.toLocaleString()} km
                        </p>
                      )}
                      <p style={{ margin: '8px 0' }}>
                        <strong>Tipo:</strong> {vehiculoData.tipo === '0km' ? 'Nuevo' : 'Usado'}
                      </p>
                      <p style={{ margin: '8px 0' }}>
                        <strong>Matrícula:</strong> {vehiculoData.matricula}
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                      <button
                        onClick={() => onEditarVehiculo(vehiculoData)}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#2196F3',
                          color: 'white',
                          border: 'none',
                          borderRadius: '3px',
                          cursor: 'pointer',
                          fontSize: '12px',
                        }}
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onEliminarVehiculo(vehiculoData.id)}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#f44336',
                          color: 'white',
                          border: 'none',
                          borderRadius: '3px',
                          cursor: 'pointer',
                          fontSize: '12px',
                        }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
