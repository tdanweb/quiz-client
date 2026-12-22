import axios from 'axios'
/*
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

*/
const api = axios.create({
  baseURL: import.meta.env.BACKEND_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})


export const mainAPI = import.meta.env.BACKEND_API_URL || 'http://localhost:5050'
export default api



