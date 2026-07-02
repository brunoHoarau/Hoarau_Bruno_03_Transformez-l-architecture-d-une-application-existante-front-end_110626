import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
  withCredentials: true, // envoie le cookie de session PHP
  headers: { 'Content-Type': 'application/json' },
})

export default client
