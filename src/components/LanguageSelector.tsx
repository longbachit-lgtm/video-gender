interface LanguageSelectorProps {
  language: 'VI' | 'EN'
  onLanguageChange: (lang: 'VI' | 'EN') => void
}

export default function LanguageSelector({
  language,
  onLanguageChange
}: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-4">
      <label className="text-sm text-gray-400">Ngôn ngữ đầu ra:</label>
      <div className="flex bg-[#1a1a1a] border border-gray-800 rounded-lg p-1">
        <button
          onClick={() => onLanguageChange('VI')}
          className={`
            px-4 py-2 rounded-md text-sm font-medium transition-all
            ${language === 'VI'
              ? 'bg-mint-green text-black'
              : 'text-gray-400 hover:text-gray-300'
            }
          `}
        >
          VI
        </button>
        <button
          onClick={() => onLanguageChange('EN')}
          className={`
            px-4 py-2 rounded-md text-sm font-medium transition-all
            ${language === 'EN'
              ? 'bg-mint-green text-black'
              : 'text-gray-400 hover:text-gray-300'
            }
          `}
        >
          EN
        </button>
      </div>
    </div>
  )
}



