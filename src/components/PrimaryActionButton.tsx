import { Loader2 } from 'lucide-react'

interface PrimaryActionButtonProps {
  disabled: boolean
  isLoading: boolean
  onClick: () => void
}

export default function PrimaryActionButton({
  disabled,
  isLoading,
  onClick
}: PrimaryActionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        w-full py-4 px-6 rounded-lg font-semibold text-lg
        transition-all duration-200
        ${disabled || isLoading
          ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
          : 'bg-mint-green text-black hover:bg-mint-green/90 active:scale-[0.98] shadow-lg shadow-mint-green/20'
        }
      `}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Đang phân tích...
        </span>
      ) : (
        'BẮT ĐẦU PHÂN TÍCH'
      )}
    </button>
  )
}



