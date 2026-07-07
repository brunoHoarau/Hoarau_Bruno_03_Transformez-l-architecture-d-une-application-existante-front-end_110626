import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTagsThunk, createTagThunk, deleteTagThunk, selectTags, selectTagsLoading } from '../../store/slices/tagsSlice'
import { UlTag } from './TagList.styles'

export default function TagList() {
  const dispatch = useDispatch()
  const tags     = useSelector(selectTags)
  const loading  = useSelector(selectTagsLoading)
  const [name, setName] = useState('')

  useEffect(() => { dispatch(fetchTagsThunk()) }, [dispatch])

  const handleCreate = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    dispatch(createTagThunk(name.trim()))
    setName('')
  }

  return (
    <section>
      <h3>Tags</h3>
      <form onSubmit={handleCreate}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nouveau tag" />
        <button type="submit">Ajouter</button>
      </form>
      {loading ? <p>Chargement…</p> : (
        <UlTag>
          {tags.map(tag => (
            <li key={tag.id}>
              {tag.name}
              <button onClick={() => dispatch(deleteTagThunk(tag.id))}>✕</button>
            </li>
          ))}
        </UlTag>
      )}
    </section>
  )
}
