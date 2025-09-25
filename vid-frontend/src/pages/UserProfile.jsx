import React, { useEffect, useState } from 'react'
import API from '../services/api'
import { useParams, Link } from 'react-router-dom'

function UserProfile() {
  const [videos, setVideos] = useState([])
  const { ownerId } = useParams()
  const [showInput, setShowInput] = useState(false)
  const [videoFile, setVideoFile] = useState(null)
  const [editingVideoId, setEditingVideoId] = useState(null)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    API.get(`/videos/user-video/${ownerId}`)
      .then(res => {
        setVideos(res.data.message)
      })
      .catch(err => {
        console.error("API Error:", err)
      })
  }, [ownerId])

  const handleDelete = (id) => {
    API.delete(`/videos/d/${id}`)
      .then(() => {
        setVideos(prev => prev.filter(video => video._id !== id))
      })
      .catch(err => console.error("Delete Error:", err))
  }

  const handleUpdate = async (videoId) => {
    if (!videoFile) return alert("Please select a video first.")
    setShowInput(true)
    setUpdating(true)

    const formData = new FormData()
    formData.append('videoFile', videoFile)

    try {
      const res = await API.post(`/videos/u/${videoId}`, formData)
      alert("Video updated!")
      setUpdating(false)
      setEditingVideoId(null)
      setShowInput(false)
      setVideoFile(null)
    } catch (error) {
      console.error("Update Error:", err)
      alert("Update failed")
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-center text-4xl font-bold mb-6 text-black">User Videos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {videos.map((video) => (
          <div className='flex flex-col max-w-84'>
            <div key={video._id} className="p-4 bg-gray-100 rounded-t hover:bg-gray-200">
              <Link
                to={`/videos/v/${video._id}`}
              >
                <h2 className="text-xl font-semibold">{video.title}</h2>
                <p className="text-sm text-gray-600">{video.description}</p>
              </Link>
            </div>
            <div className='flex flex-row bg-gray-300 rounded-b'>
              <div className='mr-2 pl-16 w-40'>
                <button onClick={() => handleDelete(video._id)} className="  text-black bg-red-300 hover:bg-red-500 rounded-lg font-semibold ">
                  Delete
                </button>
              </div>
              <div className='ml-2 pr-16 w-40'>
                <button onClick={() => {
                  setEditingVideoId(video._id)
                  setShowInput(prev => !prev)
                }} className=" text-black bg-blue-300 hover:bg-blue-500 rounded-lg font-semibold ">
                  Edit
                </button>
                {editingVideoId === video._id && (
                  <>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setVideoFile(e.target.files[0])}
                      className={showInput ? '' : 'hidden'}
                    />
                    {showInput && (
                      updating ? (
                        <p>Updating</p>
                      ) : (
                        <button
                          onClick={() => handleUpdate(video._id)}
                          className="mt-2 text-white bg-green-500 hover:bg-green-700 rounded px-3 py-1"
                        >
                          Submit Update
                        </button>)
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserProfile
