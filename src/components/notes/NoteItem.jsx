import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateNoteThunk, deleteNoteThunk, fetchNotesThunk } from '../../store/slices/notesSlice'
import { selectTags } from '../../store/slices/tagsSlice'

export default function NoteItem({ note }) {
  const dispatch  = useDispatch()
  const tags      = useSelector(selectTags)
  const [editing, setEditing] = useState(false)
  const [text,    setText]    = useState(note.text)
  const [tagId,   setTagId]   = useState(note.tag_id)

  const handleUpdate = async (e) => {
    e.preventDefault()
    const result = await dispatch(updateNoteThunk({ id: note.id, tag_id: Number(tagId), text }))
    if (updateNoteThunk.fulfilled.match(result)) {
      setEditing(false)
      dispatch(fetchNotesThunk())
    }
  }

  if (editing) {
    return (
      <li>
        <form onSubmit={handleUpdate}>
          <textarea value={text} onChange={e => setText(e.target.value)} required />
          <select value={tagId} onChange={e => setTagId(e.target.value)} required>
            {tags.map(tag => <option key={tag.id} value={tag.id}>{tag.name}</option>)}
          </select>
          <button type="submit">Sauvegarder</button>
          <button type="button" onClick={() => setEditing(false)}>Annuler</button>
        </form>
      </li>
    )
  }

  return (
    <li>
      <p>{note.text}</p>
      <small>Tag #{note.tag_id}</small>
      <button onClick={() => setEditing(true)}>Modifier</button>
      <button onClick={() => dispatch(deleteNoteThunk(note.id))}>Supprimer</button>
    </li>
  )
}
