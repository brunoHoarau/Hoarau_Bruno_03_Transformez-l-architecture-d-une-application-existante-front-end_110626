import { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from './store/slices/authSlice'
import LoginForm  from './components/auth/LoginForm'
import RegisterForm from './components/auth/RegisterForm'
import Navbar    from './components/layout/Navbar'
import NoteList  from './components/notes/NoteList'
import TagList   from './components/tags/TagList'

export default function App() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const [showRegister, setShowRegister] = useState(false)

  if (!isAuthenticated) {
    return showRegister
      ? <RegisterForm onSwitch={() => setShowRegister(false)} />
      : <LoginForm    onSwitch={() => setShowRegister(true)}  />
  }

  return (
    <>
      <Navbar />
      <main>
        <NoteList />
        <TagList />
      </main>
    </>
  )
}
