import { FileText, PenTool, Brain, Image, Video, Sparkles, Check } from 'lucide-react'

interface FeatureSelectionCardProps {
  selectedFeatures: string[]
  onSelectionChange: (features: string[]) => void
}

const features = [
  {
    id: 'extract',
    icon: FileText,
    title: 'Trích xuất kịch bản',
    description: 'Lấy transcript & chia cảnh'
  },
  {
    id: 'rewrite',
    icon: PenTool,
    title: 'Viết lại kịch bản',
    description: 'Tối ưu hook & pacing'
  },
  {
    id: 'analyze',
    icon: Brain,
    title: 'Phân tích sâu',
    description: 'Phân tích cấu trúc, viral yếu/tốt'
  },
  {
    id: 'thumbnail',
    icon: Image,
    title: 'Đánh giá thumbnail',
    description: 'Gợi ý tăng CTR'
  },
  {
    id: 'tiktok',
    icon: Video,
    title: 'Kịch bản TikTok',
    description: 'Tạo 3–5 kịch bản ngắn'
  },
  {
    id: 'hook',
    icon: Sparkles,
    title: 'Hook trending',
    description: 'Đề xuất hook viral'
  }
]

export default function FeatureSelectionCard({
  selectedFeatures,
  onSelectionChange
}: FeatureSelectionCardProps) {
  const toggleFeature = (featureId: string) => {
    if (selectedFeatures.includes(featureId)) {
      onSelectionChange(selectedFeatures.filter(id => id !== featureId))
    } else {
      onSelectionChange([...selectedFeatures, featureId])
    }
  }

  return (
    <div className="bg-[#1a1a1a] rounded-lg shadow-lg p-6 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Chọn chức năng AI</h2>
      
      <div className="grid grid-cols-2 gap-3">
        {features.map((feature) => {
          const Icon = feature.icon
          const isSelected = selectedFeatures.includes(feature.id)
          
          return (
            <div
              key={feature.id}
              onClick={() => toggleFeature(feature.id)}
              className={`
                relative p-4 rounded-lg border cursor-pointer transition-all
                ${isSelected
                  ? 'border-mint-green bg-mint-green/10 shadow-lg shadow-mint-green/20'
                  : 'border-gray-700 hover:border-gray-600 bg-[#0f0f0f] hover:shadow-lg hover:-translate-y-0.5'
                }
              `}
            >
              {/* Check icon - top right */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-mint-green flex items-center justify-center">
                  <Check className="w-3 h-3 text-black" />
                </div>
              )}
              
              <div className="flex flex-col items-center text-center">
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center mb-2
                  ${isSelected ? 'bg-mint-green/20 text-mint-green' : 'bg-gray-800 text-gray-500'}
                `}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <h3 className="font-medium text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}



