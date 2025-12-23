import { useState } from 'react'
import { Brain, FileText, Target, Tag, Image, Copy, Download, RefreshCw } from 'lucide-react'

interface AnalysisResultPanelProps {
  results: {
    scripts?: Array<{
      id: number
      hook: string
      body: string[]
      cta: string
    }>
    hooks?: string[]
    cta?: string
    thumbnail?: {
      suggestions: string[]
    }
  }
  onRegenerate: () => void
}

type TabType = 'analysis' | 'script' | 'hook' | 'thumbnail' | 'cta'

export default function AnalysisResultPanel({ results, onRegenerate }: AnalysisResultPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('script')
  const [refinementText, setRefinementText] = useState('')

  const tabs = [
    { id: 'analysis' as TabType, label: 'Phân tích', icon: Brain },
    { id: 'script' as TabType, label: 'Kịch bản', icon: FileText },
    { id: 'hook' as TabType, label: 'Hook', icon: Target },
    { id: 'thumbnail' as TabType, label: 'Thumbnail', icon: Image },
    { id: 'cta' as TabType, label: 'CTA', icon: Tag }
  ]

  const handleCopy = () => {
    let text = ''
    
    if (activeTab === 'script' && results.scripts) {
      text = results.scripts.map((script, idx) => `
TIKTOK SCRIPT #${script.id}
Hook (0–2s):
- "${script.hook}"

Body (2–12s):
${script.body.map(item => `- ${item}`).join('\n')}

CTA (12–15s):
- "${script.cta}"
      `).join('\n\n')
    } else if (activeTab === 'hook' && results.hooks) {
      text = results.hooks.map((hook, idx) => `${idx + 1}. ${hook}`).join('\n')
    } else if (activeTab === 'cta' && results.cta) {
      text = results.cta
    }
    
    if (text) {
      navigator.clipboard.writeText(text.trim())
      alert('Đã sao chép!')
    }
  }

  const handleExport = () => {
    let text = ''
    
    if (results.scripts) {
      text = results.scripts.map((script, idx) => `
TIKTOK SCRIPT #${script.id}
Hook (0–2s):
- "${script.hook}"

Body (2–12s):
${script.body.map(item => `- ${item}`).join('\n')}

CTA (12–15s):
- "${script.cta}"
      `).join('\n\n')
    }
    
    if (text) {
      const blob = new Blob([text.trim()], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'video-script.txt'
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="bg-[#1a1a1a] rounded-lg shadow-lg border border-gray-800">
      {/* Tabs */}
      <div className="flex border-b border-gray-800 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center justify-center gap-2 py-4 px-4 text-sm font-medium whitespace-nowrap
                transition-colors border-b-2
                ${isActive
                  ? 'text-mint-green border-mint-green'
                  : 'text-gray-500 hover:text-gray-300 border-transparent'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Content Area */}
      <div className="p-6">
        {activeTab === 'script' && (
          <div className="space-y-6">
            {results.scripts && results.scripts.length > 0 ? (
              results.scripts.map((script) => (
                <div key={script.id} className="space-y-4">
                  <h3 className="text-lg font-semibold text-mint-green">
                    TIKTOK SCRIPT #{script.id}
                  </h3>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-mint-green mb-2">Hook (0–2s):</h4>
                    <p className="text-gray-300 bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                      "{script.hook}"
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-mint-green mb-2">Body (2–12s):</h4>
                    <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                      <ul className="space-y-2">
                        {script.body.map((item, idx) => (
                          <li key={idx} className="text-gray-300">• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-mint-green mb-2">CTA (12–15s):</h4>
                    <p className="text-gray-300 bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                      "{script.cta}"
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                <p className="text-gray-500">Chưa có dữ liệu</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'hook' && (
          <div className="space-y-4">
            {results.hooks && results.hooks.length > 0 ? (
              <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                <ul className="space-y-3">
                  {results.hooks.map((hook, idx) => (
                    <li key={idx} className="text-gray-300">
                      <span className="text-mint-green font-medium">{idx + 1}.</span> {hook}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                <p className="text-gray-500">Chưa có dữ liệu</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'cta' && (
          <div className="space-y-4">
            <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
              <p className="text-gray-300">{results.cta || 'Chưa có dữ liệu'}</p>
            </div>
          </div>
        )}

        {activeTab === 'thumbnail' && (
          <div className="space-y-4">
            {results.thumbnail && results.thumbnail.suggestions ? (
              <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                <ul className="space-y-3">
                  {results.thumbnail.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-gray-300">
                      <span className="text-mint-green font-medium">{idx + 1}.</span> {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
                <p className="text-gray-500">Chưa có dữ liệu</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="space-y-4">
            <div className="bg-[#0f0f0f] p-4 rounded-lg border border-gray-800">
              <p className="text-gray-400 text-sm">Phân tích chi tiết sẽ được hiển thị ở đây</p>
            </div>
          </div>
        )}

        {/* Refinement Input */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <textarea
            value={refinementText}
            onChange={(e) => setRefinementText(e.target.value)}
            placeholder="Muốn chỉnh gì? Ví dụ: ngắn hơn, gắt hơn, thêm drama..."
            className="w-full bg-[#0f0f0f] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-mint-green resize-none"
            rows={3}
          />
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center gap-3 p-6 border-t border-gray-800 bg-[#0f0f0f] rounded-b-lg">
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors"
        >
          <Copy className="w-4 h-4" />
          Copy
        </button>
        
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
        
        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 px-4 py-2 bg-mint-green/20 text-mint-green hover:bg-mint-green/30 rounded-lg text-sm font-medium transition-colors ml-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </button>
      </div>
    </div>
  )
}



