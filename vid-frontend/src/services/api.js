import axios from 'axios'

const API = axios.create(
  {
    baseURL: 'http://localhost:8000/api/v1/',
    withCredentials: true

  })

API.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error('API Error:', err?.response?.data?.message || err.message)
    return Promise.reject(err)
  }
)

export default API
