import { useState } from 'react'
import VideoSourceCard from './components/VideoSourceCard'
import VideoPreviewPanel from './components/VideoPreviewPanel'
import FeatureSelectionCard from './components/FeatureSelectionCard'
import ToneStyleSelector from './components/ToneStyleSelector'
import PrimaryActionButton from './components/PrimaryActionButton'
import AnalysisResultPanel from './components/AnalysisResultPanel'
import LanguageSelector from './components/LanguageSelector'

export type VideoState = 'idle' | 'uploading' | 'processing' | 'ready' | 'error'
export type VideoInfo = {
  duration?: string
  resolution?: string
  source?: 'upload' | 'youtube'
  url?: string
}

function App() {
  const [videoState, setVideoState] = useState<VideoState>('idle')
  const [videoInfo, setVideoInfo] = useState<VideoInfo>({})
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['tiktok'])
  const [selectedTones, setSelectedTones] = useState<string[]>(['storytelling'])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResults, setAnalysisResults] = useState<any>(null)
  const [outputLanguage, setOutputLanguage] = useState<'VI' | 'EN'>('VI')

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResults({
        scripts: [
          {
            id: 1,
            hook: '90% người mới làm video sai ngay từ đây...',
            body: ['Ý chính 1', 'Ý chính 2'],
            cta: 'Follow để xem phần tiếp theo'
          }
        ],
        hooks: [
          '90% người mới làm video sai ngay từ đây...',
          'Bạn có biết bí mật này không?',
          'Đây là lỗi mà 99% creator mắc phải'
        ],
        cta: 'Follow để xem phần tiếp theo',
        thumbnail: {
          suggestions: ['Thumbnail suggestion 1', 'Thumbnail suggestion 2']
        }
      })
      setIsAnalyzing(false)
      // Auto-scroll to results
      setTimeout(() => {
        document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-100">
      <header className="border-b border-gray-800 bg-[#1a1a1a] px-6 py-4">
        <h1 className="text-xl font-semibold">AI VIDEO ANALYSIS PAGE</h1>
      </header>
      
      <main className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN - CONTROL PANEL */}
          <div className="space-y-6">
            <VideoSourceCard
              videoState={videoState}
              videoInfo={videoInfo}
              onStateChange={setVideoState}
              onVideoInfoChange={setVideoInfo}
            />
            
            <FeatureSelectionCard
              selectedFeatures={selectedFeatures}
              onSelectionChange={setSelectedFeatures}
            />
            
            <ToneStyleSelector
              selectedTones={selectedTones}
              onSelectionChange={setSelectedTones}
            />
            
            <PrimaryActionButton
              disabled={videoState !== 'ready' || selectedFeatures.length === 0 || isAnalyzing}
              isLoading={isAnalyzing}
              onClick={handleAnalyze}
            />
          </div>

          {/* RIGHT COLUMN - CONTEXT & OUTPUT */}
          <div className="space-y-6">
            <VideoPreviewPanel
              videoUrl={videoInfo.url}
              videoState={videoState}
            />
            
            {analysisResults && (
              <div id="results-panel">
                <AnalysisResultPanel
                  results={analysisResults}
                  onRegenerate={() => {
                    setIsAnalyzing(true)
                    setTimeout(() => {
                      setIsAnalyzing(false)
                    }, 2000)
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Language Selector - Footer */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <LanguageSelector
            language={outputLanguage}
            onLanguageChange={setOutputLanguage}
          />
        </div>
      </main>
    </div>
  )
}

export default App



