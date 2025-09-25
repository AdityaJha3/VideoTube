import { useState, useEffect } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'
import API from './services/api'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import UploadVideo from './pages/UploadVideo'
import VideoDetail from './pages/VideoDetail'
import UserProfile from './pages/UserProfile'

function AppContent() {
  const location = useLocation()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const excluded = ['/login', '/register', '/']
    if (!excluded.includes(location.pathname)) {
      setTimeout(() => {
        const fetchUser = async () => {
          try {
            const res = await API.get('/users/current-user')
            setUser(res.data.data)
          } catch {
            setUser(null)
          }
        }
        fetchUser()
      }, 200) // ⏳ small delay to wait for cookie
    }
  }, [location.pathname])

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        {user && (
          <>
            <Route path="/upload" element={<UploadVideo />} />
            <Route path="/user-video/:ownerId" element={<UserProfile />} />
          </>
        )}
        <Route path="/videos/v/:videoId" element={<VideoDetail user={user} />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
