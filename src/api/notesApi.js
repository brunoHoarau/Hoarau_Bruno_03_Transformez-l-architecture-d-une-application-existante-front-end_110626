import client from './client'

export const fetchNotes  = ()                          => client.get('/notes')
export const fetchNote   = (id)                        => client.get(`/notes/${id}`)
export const createNote  = (tag_id, text)              => client.post('/notes', { tag_id, text })
export const updateNote  = (id, tag_id, text)          => client.put(`/notes/${id}`, { tag_id, text })
export const deleteNote  = (id)                        => client.delete(`/notes/${id}`)
