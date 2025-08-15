import React from 'react'
import { Presentation, Download, Palette, Sparkles } from 'lucide-react'

interface HeaderProps {
  onShowTemplates: () => void
}

const Header: React.FC<HeaderProps> = ({ onShowTemplates }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b-4 border-memphis-coral shadow-lg">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Presentation className="w-8 h-8 text-memphis-purple" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-memphis-coral rounded-full animate-pulse"></div>
          </div>
          <h1 className="text-2xl font-bold text-memphis-purple">
            Deck<span className="text-memphis-coral">Craft</span>
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={onShowTemplates}
            className="flex items-center space-x-2 px-4 py-2 bg-memphis-green text-white rounded-full hover:bg-memphis-green/80 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-medium">Templates</span>
          </button>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-memphis-purple text-white rounded-full hover:bg-memphis-purple/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
            <Palette className="w-4 h-4" />
            <span className="font-medium">Themes</span>
          </button>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-memphis-coral text-white rounded-full hover:bg-memphis-coral/80 transition-all duration-300 transform hover:scale-105 shadow-lg">
            <Download className="w-4 h-4" />
            <span className="font-medium">Export</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
