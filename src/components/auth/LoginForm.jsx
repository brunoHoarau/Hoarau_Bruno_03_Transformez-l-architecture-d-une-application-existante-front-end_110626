import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginThunk, selectAuthLoading, selectAuthError, clearError } from '../../store/slices/authSlice'

export default function LoginForm({ onSwitch }) {
  const dispatch = useDispatch()
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginThunk({ email, password }))
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Connexion</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input type="email"    placeholder="Email"       value={email}    onChange={e => setEmail(e.target.value)}    required />
      <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'}</button>
      <p>Pas de compte ? <button type="button" onClick={() => { dispatch(clearError()); onSwitch() }}>S'inscrire</button></p>
    </form>
  )
}
