import { useDispatch } from 'react-redux'
import { logoutThunk } from '../../store/slices/authSlice'
import { Nav } from './Navbar.styles'

export default function Navbar() {

  const dispatch = useDispatch()

  return (
    <Nav>
      <h1>Notes App</h1>
      <button onClick={() => dispatch(logoutThunk())}>Déconnexion</button>
    </Nav>
  )
}
