import { useState, useRef } from 'react'
import { Upload, Youtube, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { VideoState, VideoInfo } from '../App'

interface VideoSourceCardProps {
  videoState: VideoState
  videoInfo: VideoInfo
  onStateChange: (state: VideoState) => void
  onVideoInfoChange: (info: VideoInfo) => void
}

export default function VideoSourceCard({
  videoState,
  videoInfo,
  onStateChange,
  onVideoInfoChange
}: VideoSourceCardProps) {
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    if (!file) return

    if (file.size > 100 * 1024 * 1024) { // 100MB limit
      onStateChange('error')
      return
    }

    onStateChange('uploading')
    setUploadProgress(0)

    // Simulate upload
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval)
          return 90
        }
        return prev + 10
      })
    }, 200)

    // Simulate processing
    setTimeout(() => {
      clearInterval(interval)
      setUploadProgress(100)
      onStateChange('processing')
      
      setTimeout(() => {
        const video = document.createElement('video')
        video.src = URL.createObjectURL(file)
        video.onloadedmetadata = () => {
          onVideoInfoChange({
            duration: formatDuration(video.duration),
            resolution: `${video.videoWidth}x${video.videoHeight}`,
            source: 'upload',
            url: URL.createObjectURL(file)
          })
          onStateChange('ready')
        }
      }, 1000)
    }, 2000)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileSelect(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFileSelect(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleYoutubeSubmit = () => {
    if (!youtubeUrl.trim()) return
    
    onStateChange('processing')
    // Simulate YouTube processing
    setTimeout(() => {
      onVideoInfoChange({
        duration: '2:30',
        resolution: '1920x1080',
        source: 'youtube',
        url: youtubeUrl
      })
      onStateChange('ready')
    }, 1500)
  }

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-[#1a1a1a] rounded-lg shadow-lg p-6 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Nguồn Video</h2>

      {/* Upload Zone - Drag & Drop */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors mb-4
          ${isDragging 
            ? 'border-mint-green bg-mint-green/10' 
            : 'border-gray-700 hover:border-mint-green'
          }
        `}
      >
        <Upload className="w-12 h-12 mx-auto mb-3 text-gray-500" />
        <p className="font-medium mb-1">Tải video lên</p>
        <p className="text-sm text-gray-500">MP4, MOV • Tối đa 10 phút</p>
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/mov"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {/* Divider */}
      <div className="flex items-center my-4">
        <div className="flex-1 border-t border-gray-700"></div>
        <span className="px-4 text-sm text-gray-500">HOẶC</span>
        <div className="flex-1 border-t border-gray-700"></div>
      </div>

      {/* YouTube Input */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 border border-gray-700 rounded-lg px-4 py-3 bg-[#0f0f0f]">
          <Youtube className="w-5 h-5 text-red-500" />
          <input
            type="text"
            placeholder="Dán link YouTube"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
            disabled={videoState === 'uploading' || videoState === 'processing'}
          />
        </div>
        <button
          onClick={handleYoutubeSubmit}
          disabled={videoState === 'uploading' || videoState === 'processing' || !youtubeUrl.trim()}
          className="w-full py-2 px-4 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Lấy video
        </button>
      </div>

      {/* Status Line */}
      <div className="mt-4 pt-4 border-t border-gray-800">
        {videoState === 'uploading' && (
          <div className="flex items-center gap-2 text-sm">
            <Loader2 className="w-4 h-4 animate-spin text-mint-green" />
            <span>Đang tải lên... {uploadProgress}%</span>
            <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden ml-2">
              <div
                className="h-full bg-mint-green transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {videoState === 'processing' && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin text-mint-green" />
            <span>AI đang đọc video...</span>
          </div>
        )}

        {videoState === 'ready' && (
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2 text-mint-green">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">Video sẵn sàng</span>
            </div>
            {videoInfo.duration && (
              <div className="text-gray-400 ml-6">• Thời lượng: {videoInfo.duration}</div>
            )}
            {videoInfo.resolution && (
              <div className="text-gray-400 ml-6">• Độ phân giải: {videoInfo.resolution}</div>
            )}
            {videoInfo.source && (
              <div className="text-gray-400 ml-6">
                • Nguồn: {videoInfo.source === 'upload' ? 'Upload' : 'YouTube'}
              </div>
            )}
          </div>
        )}

        {videoState === 'error' && (
          <div className="flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="w-4 h-4" />
            <span>Lỗi khi xử lý video</span>
            <button
              onClick={() => onStateChange('idle')}
              className="ml-auto text-mint-green hover:underline"
            >
              Thử lại
            </button>
          </div>
        )}
      </div>
    </div>
  )
}



