import { useState } from 'react'
import { Upload, Image, Video, FileText } from 'lucide-react'
import API from '../services/api'
import Cookies from 'js-cookie'

export default function UploadVideo() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [thumbnail, setThumbnail] = useState(null)
  const [uploading, setUploading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setUploading(true)

    if (!videoFile || !thumbnail) {
      alert("Video and thumbnail required")
      setUploading(false)
      return
    }

    const formData = new FormData()
    formData.append('title', title)
    formData.append('description', description)
    formData.append('videoFile', videoFile)
    formData.append('thumbnail', thumbnail)


    try {
      const res = await API.post('/videos/upload-video',
        formData,
        {
          withCredentials: true
        });

      console.log(res);
      alert('Uploaded!')
      // Reset form
      setTitle('')
      setDescription('')
      setVideoFile(null)
      setThumbnail(null)
    } catch (err) {
      console.error("Upload failed:", err)
      alert(err.response?.data?.message || 'Error uploading')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Upload Your Video</h2>
            <p className="text-slate-300">Share your content with the world</p>
          </div>

          <div className="space-y-6">
            {/* Title Input */}
            <div className="space-y-2 ml-18">
              <label className="flex items-center text-sm font-medium text-slate-200 ">
                <FileText className="w-4 h-4 mr-2" />
                Title
              </label>
              <input
                type="text"
                value={title}
                placeholder="Enter video title..."
                onChange={e => setTitle(e.target.value)}
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all"
                required
              />
            </div>

            {/* Description Input */}
            <div className="space-y-2 ml-18">
              <label className="flex items-center text-sm font-medium text-slate-200">
                <FileText className="w-4 h-4 mr-2" />
                Description
              </label>
              <textarea
                value={description}
                placeholder="Describe your video..."
                onChange={e => setDescription(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all resize-none"
                required
              />
            </div>

            {/* Video Upload */}
            <div className='flex flex-row'>
              <div className="space-y-2 mr-4">
                <label className="flex items-center text-sm font-medium text-slate-200">
                  <Video className="w-4 h-4 mr-2" />
                  Video File
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={e => setVideoFile(e.target.files[0])}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gradient-to-r file:from-purple-500 file:to-pink-500 file:text-white hover:file:from-purple-600 hover:file:to-pink-600 file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all"
                    required
                  />
                  {videoFile && (
                    <div className="mt-2 text-sm text-green-400">
                      ✓ {videoFile.name}
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnail Upload */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-slate-200">
                  <Image className="w-4 h-4 mr-2" />
                  Thumbnail
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => setThumbnail(e.target.files[0])}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gradient-to-r file:from-purple-500 file:to-pink-500 file:text-white hover:file:from-purple-600 hover:file:to-pink-600 file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all"
                    required
                  />
                  {thumbnail && (
                    <div className="mt-2 text-sm text-green-400">
                      ✓ {thumbnail.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className='ml-16'>
              {/* Submit Button */}
              <button
                onClick={submit}
                disabled={uploading}
                className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-transparent"
              >
                {uploading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                    Uploading...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Upload className="w-5 h-5 mr-2" />
                    Upload Video
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
