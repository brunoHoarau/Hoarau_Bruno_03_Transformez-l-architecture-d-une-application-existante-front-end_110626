import client from './client'

export const login    = (email, password) => client.post('/login', { email, password })
export const register = (name, email, password) => client.post('/register', { name, email, password })
export const logout   = () => client.post('/logout')
