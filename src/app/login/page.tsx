'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import LoginView from '@/views/LoginView'
import { AuthController } from '@/controllers/AuthController'

export default function LoginPage() {
  const router = useRouter()
  const authController = new AuthController()

  const [modo, setModo] = useState<'login' | 'registro'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (modo === 'login') {
        const { error: authError } = await authController.signIn(email, password)
        if (authError) {
          setError(authError.message)
        } else {
          router.push('/dashboard')
        }
      } else {
        const { error: authError } = await authController.signUp(email, password)
        if (authError) {
          setError(authError.message)
        } else {
          setModo('login')
          setEmail('')
          setPassword('')
          alert('Registro exitoso. Por favor inicia sesión.')
        }
      }
    } catch (err) {
      setError('Error en la autenticación')
    } finally {
      setLoading(false)
    }
  }

  return (
    <LoginView
      modo={modo}
      email={email}
      password={password}
      loading={loading}
      error={error}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onModoChange={(m) => {
        setModo(m)
        setError('')
        setEmail('')
        setPassword('')
      }}
      onSubmit={handleSubmit}
    />
  )
}
