import client from './client'

export const fetchTags  = ()       => client.get('/tags')
export const createTag  = (name)   => client.post('/tags', { name })
export const deleteTag  = (id)     => client.delete(`/tags/${id}`)
