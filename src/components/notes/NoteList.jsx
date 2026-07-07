import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNotesThunk, selectNotes, selectNotesLoading, selectNotesError } from '../../store/slices/notesSlice'
import NoteItem from './NoteItem'
import NoteForm from './NoteForm'

export default function NoteList() {
  const dispatch = useDispatch()
  const notes    = useSelector(selectNotes)
  const loading  = useSelector(selectNotesLoading)
  const error    = useSelector(selectNotesError)

  useEffect(() => { dispatch(fetchNotesThunk()) }, [dispatch])

  return (
    <section>
      
      <h3>Mes notes ({notes.length})</h3>
      {error   && <p style={{ color: 'red' }}>{error}</p>}
      {loading ? <p>Chargement…</p> : (
        <ul>
          {notes.map(note => <NoteItem key={note.id} note={note} />)}
        </ul>
      )}
      <NoteForm />
    </section>
  )
}
