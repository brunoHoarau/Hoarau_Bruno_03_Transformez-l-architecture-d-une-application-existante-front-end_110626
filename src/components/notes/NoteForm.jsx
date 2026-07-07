import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createNoteThunk, fetchNotesThunk } from '../../store/slices/notesSlice'
import { selectTags } from '../../store/slices/tagsSlice'
import { Form, FormRow, Textarea, Button } from './NoteForm.styles'

export default function NoteForm() {
  const dispatch = useDispatch()
  const tags     = useSelector(selectTags)
  const [text,   setText]   = useState('')
  const [tagId,  setTagId]  = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim() || !tagId) return
    const result = await dispatch(createNoteThunk({ tag_id: Number(tagId), text: text.trim() }))
    if (createNoteThunk.fulfilled.match(result)) {
      setText('')
      setTagId('')
      dispatch(fetchNotesThunk())
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <h3>Nouvelle note</h3>
      <FormRow>
        <Textarea value={text} onChange={e => setText(e.target.value)} placeholder="Contenu de la note" required />
        <select value={tagId} onChange={e => setTagId(e.target.value)} required>
          <option value="">-- Choisir un tag --</option>
          {tags.map(tag => <option key={tag.id} value={tag.id}>{tag.name}</option>)}
        </select>
      </FormRow>
      <Button type="submit">Créer</Button>
    </Form>
  )
}
