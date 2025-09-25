import { useState } from 'react'
import API from '../services/api'

export default function Register() {
  const [form, setForm] = useState({
    fullname: '',
    username: '',
    email: '',
    password: '',
  })
  const [avatar, setAvatar] = useState(null)
  const [coverImage, setCoverImage] = useState(null)

  const submit = async e => {
    e.preventDefault()
    
    // Validate required fields
    if (!form.fullname || !form.username || !form.email || !form.password) {
      alert('Please fill in all required fields')
      return
    }
    
    if (!avatar) {
      alert('Avatar image is required')
      return
    }
    
    const fd = new FormData()
    fd.append('fullname', form.fullname)
    fd.append('username', form.username)
    fd.append('email', form.email)
    fd.append('password', form.password)
    fd.append('avatar', avatar)
    if (coverImage) fd.append('coverImage', coverImage)

    try {
      const res = await API.post('/users/register', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      localStorage.setItem('vidtube-user', JSON.stringify(res.data))
      window.location = '/'
    } catch (err) {
      alert(err.response?.data?.message || 'Error registering')
    }
  }

  return (
    <form onSubmit={submit} style={{ padding: '1rem' }}>
      <h2>Register</h2>
      <input
        placeholder="Full Name *"
        value={form.fullname}
        onChange={e => setForm({ ...form, fullname: e.target.value })}
        required
      /><br />

      <input
        placeholder="Username *"
        value={form.username}
        onChange={e => setForm({ ...form, username: e.target.value })}
        required
      /><br />

      <input
        placeholder="Email"
        type="email"
        onChange={e => setForm({ ...form, email: e.target.value })}
      /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      /><br />

      <label>Avatar Image:</label><br />
      <input
        type="file"
        accept="image/*"
        onChange={e => setAvatar(e.target.files[0])}
      /><br />

      <label>Cover Image:</label><br />
      <input
        type="file"
        accept="image/*"
        onChange={e => setCoverImage(e.target.files[0])}
      /><br />

      <button type="submit">Register</button>
    </form>
  )
}
