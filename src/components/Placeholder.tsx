'use client'

import { Play } from 'lucide-react'

interface PlaceholderProps {
  type?: 'image' | 'video'
  width: number
  height: number
  text?: string
  className?: string
  onClick?: () => void
}

export function Placeholder({ 
  type = 'image', 
  width, 
  height, 
  text, 
  className = '', 
  onClick 
}: PlaceholderProps) {
  const aspectRatio = (height / width) * 100

  return (
    <div
      className={`
        relative bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden cursor-pointer
        hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors
        ${className}
      `}
      style={{ paddingBottom: `${aspectRatio}%` }}
      onClick={onClick}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          {type === 'video' && (
            <div className="mb-2">
              <Play className="w-12 h-12 mx-auto text-gray-500 dark:text-gray-400" />
            </div>
          )}
          <p className="text-gray-600 dark:text-gray-300 font-medium">
            {text || `${type.toUpperCase()} ${width}×${height}`}
          </p>
        </div>
      </div>
    </div>
  )
}

