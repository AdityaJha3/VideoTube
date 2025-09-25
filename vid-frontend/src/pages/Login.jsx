import { useState } from 'react'
import API from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await API.post('/users/login', form, {
        withCredentials: true
      })

      const res = await API.get('/users/current-user')
      setUser(res.data.data)

      navigate('/')
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <form
      autoComplete="off"
      onSubmit={handleSubmit}
      className="p-4 max-w-sm mx-auto space-y-3">
      <h2 className="text-xl font-bold text-center">Login</h2>

      <input
        type="email"
        autoComplete="off"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full px-3 py-2 border rounded"
        required
      />

      <input
        type="password"
        autoComplete="off"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="w-full px-3 py-2 border rounded"
        required
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Login
      </button>
    </form>
  )
}
