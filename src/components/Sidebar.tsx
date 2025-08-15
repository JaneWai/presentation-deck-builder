import React from 'react'
import { Plus, Trash2, Copy } from 'lucide-react'
import { SlideData } from '../types'

interface SidebarProps {
  slides: SlideData[]
  currentSlide: number
  onSlideSelect: (index: number) => void
  onAddSlide: () => void
  onDeleteSlide: (index: number) => void
}

const Sidebar: React.FC<SidebarProps> = ({
  slides,
  currentSlide,
  onSlideSelect,
  onAddSlide,
  onDeleteSlide
}) => {
  const getBackgroundColor = (background: string) => {
    const colorMap: { [key: string]: string } = {
      'memphis-coral': 'bg-memphis-coral',
      'memphis-purple': 'bg-memphis-purple',
      'memphis-green': 'bg-memphis-green',
      'memphis-pink': 'bg-memphis-pink',
      'memphis-yellow': 'bg-memphis-yellow',
      'memphis-cyan': 'bg-memphis-cyan',
      'memphis-orange': 'bg-memphis-orange',
      'memphis-magenta': 'bg-memphis-magenta',
    }
    return colorMap[background] || 'bg-gray-200'
  }

  return (
    <div className="w-80 bg-white/95 backdrop-blur-sm border-r-4 border-memphis-purple shadow-xl overflow-y-auto">
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-memphis-purple">Slides</h2>
          <button
            onClick={onAddSlide}
            className="flex items-center space-x-2 px-3 py-2 bg-memphis-green text-white rounded-full hover:bg-memphis-green/80 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Add</span>
          </button>
        </div>

        <div className="space-y-4">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`relative group cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                currentSlide === index ? 'ring-4 ring-memphis-coral' : ''
              }`}
              onClick={() => onSlideSelect(index)}
            >
              <div className={`aspect-video rounded-lg ${getBackgroundColor(slide.background)} p-4 shadow-lg relative overflow-hidden`}>
                {/* Memphis geometric decorations */}
                <div className="absolute top-2 right-2 w-4 h-4 bg-white/30 rounded-full"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 bg-white/20 transform rotate-45"></div>
                
                <div className="relative z-10">
                  <h3 className="text-white font-bold text-sm mb-2 truncate">
                    {slide.title}
                  </h3>
                  <p className="text-white/80 text-xs line-clamp-3">
                    {slide.content}
                  </p>
                </div>

                {/* Slide number */}
                <div className="absolute top-2 left-2 bg-white/90 text-memphis-purple text-xs font-bold px-2 py-1 rounded-full">
                  {index + 1}
                </div>
              </div>

              {/* Action buttons */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-1">
                <button className="p-1 bg-white/90 rounded-full hover:bg-white transition-colors">
                  <Copy className="w-3 h-3 text-memphis-purple" />
                </button>
                {slides.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteSlide(index)
                    }}
                    className="p-1 bg-white/90 rounded-full hover:bg-white transition-colors"
                  >
                    <Trash2 className="w-3 h-3 text-memphis-coral" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
