import { useDispatch } from 'react-redux'
import { logoutThunk } from '../../store/slices/authSlice'

export default function Navbar() {
  const dispatch = useDispatch()

  return (
    <nav>
      <strong>Notes App</strong>
      <button onClick={() => dispatch(logoutThunk())}>Déconnexion</button>
    </nav>
  )
}
