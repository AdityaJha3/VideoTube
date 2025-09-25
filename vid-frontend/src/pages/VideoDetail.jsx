import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Heart, Eye, Send, MessageCircle, User } from 'lucide-react'
import API from '../services/api'

export default function VideoDetail({ user }) {
  const { videoId } = useParams()
  const [v, sV] = useState(null)
  const [likesCount, setLikesCount] = useState(0)
  const [liked, setLiked] = useState(false)
  const [comment, setComment] = useState("")

  const handleLike = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("vidtube-user"));
      const accessToken = currentUser?.accessToken;

      const res = await API.post(`/likes/video-like/${videoId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      )

      const newLiked = res.data.data.liked;
      const newCount = res.data.data.likesCount;
      setLiked(newLiked);
      setLikesCount(newCount);
    } catch (err) {
      alert("Error liking video")
      console.error(err)
    }
  }

  const handleCommentSubmit = async () => {
    if (!comment.trim()) return

    try {
      const currentUser = JSON.parse(localStorage.getItem("vidtube-user"));
      const accessToken = currentUser?.accessToken;

      const res = await API.post(`/comments/add-comment-video/${videoId}`,
        { content: comment },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      );

      //console.log("New Comment Response:", res.data.data)

      // Add the new comment to UI
      sV(prev => ({
        ...prev,
        comments: [...(prev.comments || []), res.data.data]
      }));

      setComment("");

    } catch (err) {
      alert("Error posting comment");
      console.error(err);
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  const handleCommentDelete = async (cId) => {
    try {
      await API.delete(`/comments/delete-comment/${cId}`)
      sV(prev => ({
        ...prev,
        comments: prev.comments.filter(comm => comm._id !== cId)
      }));
    } catch (error) {
      console.log("Error while deleting comment");
    }
  }

  useEffect(() => {
    const fetchVideoDetails = async () => {
      try {
        const currentUser = JSON.parse(localStorage.getItem('vidtube-user'));
        const accessToken = currentUser?.accessToken;

        // 1. Get video details
        const videoRes = await API.get(`/videos/v/${videoId}`);
        const video = videoRes.data.data;
        sV(video);

        setLikesCount(video.likesCount || 0);

        // 2. Get like status
        if (accessToken) {
          const likeRes = await API.get(`/likes/video-details/${videoId}`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            });

          setLiked(likeRes.data.data.liked);
        }

        //3. Get all comments
        const commentsRes = await API.get(`/comments/all-comment/${videoId}`);
        const loadedComments = commentsRes.data.data.map(c => ({
          ...c,
          userName: c.userName || "Anonymous"
        }));

        sV(prev => ({
          ...prev,
          comments: loadedComments
        }));

      } catch (err) {
        console.error("Error loading video or like status:", err);
      }
    };

    fetchVideoDetails();
  }, [videoId]);

  if (!v) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
          <p className="text-gray-300 text-lg">Loading amazing content...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <div className="relative group">
              <div className="bg-black rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 group-hover:scale-[1.02]">
                <video
                  controls
                  className="w-full aspect-video object-cover"
                  src={v.videoFile}
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Video Info */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent leading-tight">
                {v.title}
              </h1>

              {/* Stats & Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-4 px-6 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50">
                <div className="flex items-center gap-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    <span className="font-medium">{formatNumber(v.views)} views</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className={`w-5 h-5 ${liked ? 'text-red-500' : ''}`} />
                    <span className="font-medium">{formatNumber(likesCount)} likes</span>
                  </div>
                </div>

                <button
                  onClick={handleLike}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${liked
                    ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/25'
                    : 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600'
                    }`}
                >
                  <div className="flex items-center gap-2">
                    <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                    {liked ? 'Liked' : 'Like'}
                  </div>
                </button>
              </div>

              {/* Description */}
              <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/30">
                <p className="text-gray-300 leading-relaxed">
                  {v.description}
                </p>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-6">
            <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl border border-gray-700/40 p-6">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="w-6 h-6 text-purple-400" />
                <h2 className="text-xl font-bold">Comments</h2>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
                  {v.comments?.length || 0}
                </span>
              </div>

              {/* Add Comment */}
              <div className="space-y-4 mb-8">
                <div className="relative">
                  <textarea
                    rows="3"
                    className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-200 resize-none"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts..."
                  />
                </div>
                <button
                  onClick={handleCommentSubmit}
                  disabled={!comment.trim()}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    Post Comment
                  </div>
                </button>
              </div>

              {/* Comments List */}
              <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                {Array.isArray(v.comments) && v.comments.length > 0 ? (
                  v.comments.map(c => (
                    <div key={c._id} className="group p-4 bg-gray-700/30 rounded-lg border border-gray-600/30 hover:bg-gray-700/50 transition-all duration-200">
                      <div className="flex items-start gap-3 relative">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-gray-200 text-sm">
                              {c.userName || "Anonymous"}
                            </span>
                            <span className="text-gray-500 text-xs">
                              {formatTimeAgo(c.createdAt)}
                            </span>
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed break-words">
                            {c.content}
                          </p>
                        </div>
                        {user && String(c.owner) === String(user._id) && (
                          <div className="absolute top-0 right-0 flex items-center gap-1 transition-opacity duration-200">
                            <button className="p-1.5 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-md transition-all duration-200 text-xs font-medium">
                              Edit
                            </button>
                            <button
                              onClick={() => handleCommentDelete(c._id)}
                              className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-all duration-200 text-xs font-medium">
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <MessageCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400">No comments yet.</p>
                    <p className="text-gray-500 text-sm">Be the first to share your thoughts!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(55, 65, 81, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(147, 125, 216, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(147, 125, 216, 0.7);
        }
      `}</style>
    </div>
  )
}