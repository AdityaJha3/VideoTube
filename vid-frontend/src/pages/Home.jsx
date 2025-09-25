import { useEffect, useState } from 'react'
import { Play, Clock, Eye } from 'lucide-react'
import API from '../services/api'
import { Link } from 'react-router-dom'

export default function Home() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/videos/all-videos')
      .then(res => {
        //console.log('VIDEOS:', res.data)
        setVideos(res.data.data.videos)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading amazing videos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        <div className="relative px-6 py-16 sm:py-24 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
              Discover Videos
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-300 max-w-2xl mx-auto">
              Explore our curated collection of premium video content designed to inspire and educate.
            </p>
          </div>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="px-6 pb-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {Array.isArray(videos) && videos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map(video => (
                <Link
                  key={video._id}
                  to={`/videos/v/${video._id}`}
                  className="group cursor-pointer block transform transition-all duration-300 hover:scale-105"
                >
                  <div className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden shadow-2xl border border-white/20 hover:border-purple-400/50 transition-all duration-300">
                    {/* Video Thumbnail */}
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                      
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-purple-500/80 transition-all duration-300 border border-white/30">
                          <Play className="w-8 h-8 text-white fill-current" />
                        </div>
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute bottom-3 right-3 bg-black/80 text-white text-sm px-2 py-1 rounded-lg flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {video.duration}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors">
                        {video.title}
                      </h3>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed">
                        {video.description}
                      </p>
                      
                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{video.views || '1.2K'} views</span>
                        </div>
                        <div className="text-purple-400 font-medium group-hover:text-purple-300">
                          Watch Now →
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-white/20 max-w-md mx-auto">
                <Play className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Videos Found</h3>
                <p className="text-gray-300">
                  Check back later for amazing video content.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}