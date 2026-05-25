'use client'

interface LoginViewProps {
  modo: 'login' | 'registro'
  email: string
  password: string
  loading: boolean
  error: string
  onEmailChange: (email: string) => void
  onPasswordChange: (password: string) => void
  onModoChange: (modo: 'login' | 'registro') => void
  onSubmit: (e: React.FormEvent) => void
}

export default function LoginView({
  modo,
  email,
  password,
  loading,
  error,
  onEmailChange,
  onPasswordChange,
  onModoChange,
  onSubmit,
}: LoginViewProps) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '400px', margin: '50px auto' }}>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
        <h2>{modo === 'login' ? 'Iniciar Sesión' : 'Registrarse'}</h2>

        {error && (
          <div style={{ color: 'red', marginBottom: '10px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '3px' }}>
            {error}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              required
              disabled={loading}
              style={{
                width: '100%',
                padding: '8px',
                boxSizing: 'border-box',
                opacity: loading ? 0.6 : 1,
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              required
              disabled={loading}
              style={{
                width: '100%',
                padding: '8px',
                boxSizing: 'border-box',
                opacity: loading ? 0.6 : 1,
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              marginBottom: '10px',
            }}
          >
            {loading ? 'Procesando...' : modo === 'login' ? 'Iniciar Sesión' : 'Registrarse'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          {modo === 'login' ? (
            <>
              <p>¿No tienes cuenta?</p>
              <button
                onClick={() => onModoChange('registro')}
                style={{
                  backgroundColor: '#2196F3',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Ir a Registro
              </button>
            </>
          ) : (
            <>
              <p>¿Ya tienes cuenta?</p>
              <button
                onClick={() => onModoChange('login')}
                style={{
                  backgroundColor: '#2196F3',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Ir a Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
