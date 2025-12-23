interface ToneStyleSelectorProps {
  selectedTones: string[]
  onSelectionChange: (tones: string[]) => void
}

const tones = [
  { id: 'professional', label: 'Chuyên nghiệp' },
  { id: 'friendly', label: 'Thân thiện' },
  { id: 'humorous', label: 'Hài hước' },
  { id: 'exciting', label: 'Kích thích' },
  { id: 'educational', label: 'Giáo dục' },
  { id: 'storytelling', label: 'Storytelling' }
]

export default function ToneStyleSelector({
  selectedTones,
  onSelectionChange
}: ToneStyleSelectorProps) {
  const toggleTone = (toneId: string) => {
    if (selectedTones.includes(toneId)) {
      onSelectionChange(selectedTones.filter(id => id !== toneId))
    } else {
      onSelectionChange([...selectedTones, toneId])
    }
  }

  return (
    <div className="bg-[#1a1a1a] rounded-lg shadow-lg p-6 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Tone & Style</h2>
      
      <div className="flex flex-wrap gap-2">
        {tones.map((tone) => {
          const isSelected = selectedTones.includes(tone.id)
          
          return (
            <button
              key={tone.id}
              onClick={() => toggleTone(tone.id)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all
                ${isSelected
                  ? 'bg-mint-green text-black'
                  : 'bg-[#0f0f0f] text-gray-400 border border-gray-700 hover:border-gray-600'
                }
              `}
            >
              {tone.label}
            </button>
          )
        })}
      </div>
      
      {selectedTones.length === 0 && (
        <p className="text-xs text-gray-500 mt-3">Không chọn = Neutral (mặc định)</p>
      )}
    </div>
  )
}



