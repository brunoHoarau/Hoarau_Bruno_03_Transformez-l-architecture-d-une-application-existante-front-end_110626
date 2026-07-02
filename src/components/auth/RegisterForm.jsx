import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registerThunk, selectAuthLoading, selectAuthError, clearError } from '../../store/slices/authSlice'

export default function RegisterForm({ onSwitch }) {
  const dispatch = useDispatch()
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)

  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await dispatch(registerThunk({ name, email, password }))
    if (registerThunk.fulfilled.match(result)) onSwitch()
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Inscription</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input type="text"     placeholder="Nom"          value={name}     onChange={e => setName(e.target.value)}     required />
      <input type="email"    placeholder="Email"        value={email}    onChange={e => setEmail(e.target.value)}    required />
      <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit" disabled={loading}>{loading ? 'Inscription…' : "S'inscrire"}</button>
      <p>Déjà un compte ? <button type="button" onClick={() => { dispatch(clearError()); onSwitch() }}>Se connecter</button></p>
    </form>
  )
}
