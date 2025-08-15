import React, { useState } from 'react'
import { Type, Image, Square, Circle, Triangle, Palette } from 'lucide-react'
import { SlideData } from '../types'

interface CanvasProps {
  slide: SlideData
  onUpdateSlide: (slide: SlideData) => void
}

const Canvas: React.FC<CanvasProps> = ({ slide, onUpdateSlide }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [isEditingContent, setIsEditingContent] = useState(false)

  const backgroundColors = [
    { name: 'Coral', value: 'memphis-coral', class: 'bg-memphis-coral' },
    { name: 'Purple', value: 'memphis-purple', class: 'bg-memphis-purple' },
    { name: 'Green', value: 'memphis-green', class: 'bg-memphis-green' },
    { name: 'Pink', value: 'memphis-pink', class: 'bg-memphis-pink' },
    { name: 'Yellow', value: 'memphis-yellow', class: 'bg-memphis-yellow' },
    { name: 'Cyan', value: 'memphis-cyan', class: 'bg-memphis-cyan' },
    { name: 'Orange', value: 'memphis-orange', class: 'bg-memphis-orange' },
    { name: 'Magenta', value: 'memphis-magenta', class: 'bg-memphis-magenta' },
  ]

  const getBackgroundClass = (background: string) => {
    const color = backgroundColors.find(c => c.value === background)
    return color?.class || 'bg-gray-200'
  }

  const updateTitle = (newTitle: string) => {
    onUpdateSlide({ ...slide, title: newTitle })
  }

  const updateContent = (newContent: string) => {
    onUpdateSlide({ ...slide, content: newContent })
  }

  const updateBackground = (newBackground: string) => {
    onUpdateSlide({ ...slide, background: newBackground })
  }

  return (
    <div className="flex-1 p-6 overflow-hidden">
      <div className="h-full flex flex-col">
        {/* Toolbar */}
        <div className="mb-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border-2 border-memphis-purple/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h3 className="text-lg font-bold text-memphis-purple">Design Tools</h3>
              <div className="flex items-center space-x-2">
                <button className="p-2 bg-memphis-coral text-white rounded-full hover:bg-memphis-coral/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <Type className="w-4 h-4" />
                </button>
                <button className="p-2 bg-memphis-green text-white rounded-full hover:bg-memphis-green/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <Image className="w-4 h-4" />
                </button>
                <button className="p-2 bg-memphis-purple text-white rounded-full hover:bg-memphis-purple/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <Square className="w-4 h-4" />
                </button>
                <button className="p-2 bg-memphis-orange text-white rounded-full hover:bg-memphis-orange/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <Circle className="w-4 h-4" />
                </button>
                <button className="p-2 bg-memphis-magenta text-white rounded-full hover:bg-memphis-magenta/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <Triangle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Background color picker */}
            <div className="flex items-center space-x-2">
              <Palette className="w-5 h-5 text-memphis-purple" />
              <div className="flex space-x-1">
                {backgroundColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => updateBackground(color.value)}
                    className={`w-8 h-8 rounded-full ${color.class} border-2 transition-all duration-300 transform hover:scale-110 shadow-lg ${
                      slide.background === color.value ? 'border-white ring-2 ring-memphis-purple' : 'border-white/50'
                    }`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-full max-w-4xl aspect-video bg-white rounded-2xl shadow-2xl border-4 border-white overflow-hidden">
            <div className={`w-full h-full ${getBackgroundClass(slide.background)} relative overflow-hidden`}>
              {/* Memphis geometric background patterns */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-8 left-8 w-12 h-12 bg-white rounded-full animate-pulse-fast"></div>
                <div className="absolute top-16 right-12 w-8 h-8 bg-white transform rotate-45"></div>
                <div className="absolute bottom-12 left-16 w-10 h-10 bg-white" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
                <div className="absolute bottom-8 right-8 w-6 h-6 bg-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/4 w-4 h-16 bg-white transform rotate-12"></div>
                <div className="absolute top-1/3 right-1/4 w-14 h-4 bg-white transform -rotate-12"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-12 h-full flex flex-col justify-center">
                {isEditingTitle ? (
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => updateTitle(e.target.value)}
                    onBlur={() => setIsEditingTitle(false)}
                    onKeyPress={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                    className="text-4xl font-bold text-white bg-transparent border-2 border-white/50 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:border-white"
                    autoFocus
                  />
                ) : (
                  <h1
                    onClick={() => setIsEditingTitle(true)}
                    className="text-4xl font-bold text-white mb-6 cursor-pointer hover:bg-white/10 rounded-lg px-4 py-2 transition-all duration-300"
                  >
                    {slide.title}
                  </h1>
                )}

                {isEditingContent ? (
                  <textarea
                    value={slide.content}
                    onChange={(e) => updateContent(e.target.value)}
                    onBlur={() => setIsEditingContent(false)}
                    className="text-xl text-white bg-transparent border-2 border-white/50 rounded-lg px-4 py-2 focus:outline-none focus:border-white resize-none h-32"
                    autoFocus
                  />
                ) : (
                  <p
                    onClick={() => setIsEditingContent(true)}
                    className="text-xl text-white cursor-pointer hover:bg-white/10 rounded-lg px-4 py-2 transition-all duration-300"
                  >
                    {slide.content}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Canvas
