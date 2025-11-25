// src/pages/LoginPage.jsx
import { useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../firebase'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  const { user } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }

      // después de login te vas a productos
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">
        {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
      </h2>

      {user && (
        <p className="text-center">
          Ya iniciaste sesión como <strong>{user.email}</strong>
        </p>
      )}

      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: 400 }}>
        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary w-100" type="submit">
          {isRegister ? 'Registrarse' : 'Ingresar'}
        </button>

        <button
          type="button"
          className="btn btn-link w-100 mt-2"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? '¿Ya tienes cuenta? Inicia sesión'
            : '¿No tienes cuenta? Regístrate'}
        </button>
      </form>
    </div>
  )
}

// 🔥 ESTA LÍNEA ES LA QUE MATA EL ERROR:
export default LoginPage
