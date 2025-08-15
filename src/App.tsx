import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import TemplateGallery from './components/TemplateGallery'
import { SlideData, Template } from './types'

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slides, setSlides] = useState<SlideData[]>([
    {
      id: '1',
      title: 'Welcome to Your Presentation',
      content: 'Click to edit this slide',
      background: 'memphis-coral',
      elements: []
    }
  ])
  const [showTemplates, setShowTemplates] = useState(false)

  const addSlide = () => {
    const newSlide: SlideData = {
      id: Date.now().toString(),
      title: 'New Slide',
      content: 'Click to edit',
      background: 'memphis-purple',
      elements: []
    }
    setSlides([...slides, newSlide])
    setCurrentSlide(slides.length)
  }

  const deleteSlide = (index: number) => {
    if (slides.length > 1) {
      const newSlides = slides.filter((_, i) => i !== index)
      setSlides(newSlides)
      if (currentSlide >= newSlides.length) {
        setCurrentSlide(newSlides.length - 1)
      }
    }
  }

  const updateSlide = (index: number, updatedSlide: SlideData) => {
    const newSlides = [...slides]
    newSlides[index] = updatedSlide
    setSlides(newSlides)
  }

  const applyTemplate = (template: Template) => {
    setSlides(template.slides)
    setCurrentSlide(0)
    setShowTemplates(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-memphis-pink via-memphis-yellow to-memphis-cyan font-fredoka">
      {/* Memphis geometric background patterns */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-memphis-coral rounded-full opacity-20 animate-bounce-slow"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-memphis-purple transform rotate-45 opacity-30 animate-pulse-fast"></div>
        <div className="absolute bottom-20 left-32 w-24 h-24 bg-memphis-green opacity-25" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
        <div className="absolute top-1/2 right-10 w-12 h-12 bg-memphis-orange rounded-full opacity-20 animate-wiggle"></div>
        <div className="absolute bottom-32 right-1/3 w-18 h-18 bg-memphis-magenta transform rotate-12 opacity-25"></div>
      </div>

      <Header onShowTemplates={() => setShowTemplates(true)} />
      
      <div className="flex h-screen pt-16">
        <Sidebar 
          slides={slides}
          currentSlide={currentSlide}
          onSlideSelect={setCurrentSlide}
          onAddSlide={addSlide}
          onDeleteSlide={deleteSlide}
        />
        
        <Canvas 
          slide={slides[currentSlide]}
          onUpdateSlide={(updatedSlide) => updateSlide(currentSlide, updatedSlide)}
        />
      </div>

      {showTemplates && (
        <TemplateGallery 
          onClose={() => setShowTemplates(false)}
          onApplyTemplate={applyTemplate}
        />
      )}
    </div>
  )
}

export default App
