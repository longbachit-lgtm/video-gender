import { useState, useRef, useEffect } from 'react'
import { Play, Pause } from 'lucide-react'
import { VideoState } from '../App'

interface VideoPreviewPanelProps {
  videoUrl?: string
  videoState: VideoState
}

export default function VideoPreviewPanel({ videoUrl, videoState }: VideoPreviewPanelProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [selectedStart, setSelectedStart] = useState<number | null>(null)
  const [selectedEnd, setSelectedEnd] = useState<number | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const updateTime = () => setCurrentTime(video.currentTime)
    const updateDuration = () => setDuration(video.duration)

    video.addEventListener('timeupdate', updateTime)
    video.addEventListener('loadedmetadata', updateDuration)

    return () => {
      video.removeEventListener('timeupdate', updateTime)
      video.removeEventListener('loadedmetadata', updateDuration)
    }
  }, [videoUrl])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current
    if (!video || !duration) return

    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = percentage * duration

    video.currentTime = newTime
    setCurrentTime(newTime)
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (videoState !== 'ready' || !videoUrl) {
    return (
      <div className="bg-[#1a1a1a] rounded-lg shadow-lg p-6 border border-gray-800">
        <h2 className="text-lg font-semibold mb-4">Ngữ cảnh Video</h2>
        <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center text-gray-600">
          Chưa có video
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#1a1a1a] rounded-lg shadow-lg p-6 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Ngữ cảnh Video</h2>
      
      {/* Video Player */}
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-4">
        <video
          ref={videoRef}
          src={videoUrl}
          className="w-full h-full"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        
        {/* Play/Pause Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
          <button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white" />
            ) : (
              <Play className="w-8 h-8 text-white ml-1" />
            )}
          </button>
        </div>

        {/* Time Overlay */}
        <div className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 rounded text-sm">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      {/* Timeline Bar */}
      <div className="space-y-2">
        <div
          className="relative h-2 bg-gray-800 rounded-full cursor-pointer"
          onClick={handleTimelineClick}
        >
          {/* Progress */}
          <div
            className="absolute h-full bg-mint-green rounded-full"
            style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
          />
          
          {/* Selection Range */}
          {selectedStart !== null && selectedEnd !== null && duration && (
            <div
              className="absolute h-full bg-blue-500/50 rounded-full"
              style={{
                left: `${(selectedStart / duration) * 100}%`,
                width: `${((selectedEnd - selectedStart) / duration) * 100}%`
              }}
            />
          )}
        </div>

        {/* Segment Labels */}
        <div className="flex justify-between text-xs text-gray-500">
          <span>Hook</span>
          <span>Main Content</span>
          <span>CTA</span>
        </div>
      </div>
    </div>
  )
}



