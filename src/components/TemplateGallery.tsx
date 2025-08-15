import React from 'react'
import { X, Sparkles } from 'lucide-react'
import { Template } from '../types'

interface TemplateGalleryProps {
  onClose: () => void
  onApplyTemplate: (template: Template) => void
}

const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onClose, onApplyTemplate }) => {
  const templates: Template[] = [
    {
      id: '1',
      name: 'Memphis Pitch Deck',
      description: 'Perfect for startup presentations with bold Memphis design',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      slides: [
        {
          id: '1',
          title: 'Your Startup Name',
          content: 'Revolutionizing the way people think about presentations',
          background: 'memphis-coral',
          elements: []
        },
        {
          id: '2',
          title: 'The Problem',
          content: 'Traditional presentations are boring and uninspiring',
          background: 'memphis-purple',
          elements: []
        },
        {
          id: '3',
          title: 'Our Solution',
          content: 'Memphis-inspired design that captures attention and drives engagement',
          background: 'memphis-green',
          elements: []
        },
        {
          id: '4',
          title: 'Market Opportunity',
          content: '$50B presentation software market growing at 8% annually',
          background: 'memphis-yellow',
          elements: []
        },
        {
          id: '5',
          title: 'Thank You',
          content: 'Questions? Let\'s discuss how we can transform presentations together',
          background: 'memphis-cyan',
          elements: []
        }
      ]
    },
    {
      id: '2',
      name: 'Creative Portfolio',
      description: 'Showcase your creative work with vibrant Memphis aesthetics',
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      slides: [
        {
          id: '1',
          title: 'Creative Portfolio',
          content: 'Showcasing innovative design solutions',
          background: 'memphis-magenta',
          elements: []
        },
        {
          id: '2',
          title: 'About Me',
          content: 'Passionate designer with 5+ years of experience in Memphis-inspired aesthetics',
          background: 'memphis-orange',
          elements: []
        },
        {
          id: '3',
          title: 'Featured Projects',
          content: 'A collection of bold, geometric designs that push creative boundaries',
          background: 'memphis-purple',
          elements: []
        },
        {
          id: '4',
          title: 'Design Philosophy',
          content: 'Maximalism meets functionality - creating memorable visual experiences',
          background: 'memphis-green',
          elements: []
        }
      ]
    },
    {
      id: '3',
      name: 'Product Launch',
      description: 'Launch your product with maximum visual impact',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      slides: [
        {
          id: '1',
          title: 'Introducing Our New Product',
          content: 'The future of innovation starts here',
          background: 'memphis-coral',
          elements: []
        },
        {
          id: '2',
          title: 'Key Features',
          content: 'Revolutionary technology meets stunning Memphis design principles',
          background: 'memphis-cyan',
          elements: []
        },
        {
          id: '3',
          title: 'Target Audience',
          content: 'Creative professionals who demand both style and substance',
          background: 'memphis-yellow',
          elements: []
        },
        {
          id: '4',
          title: 'Launch Timeline',
          content: 'Q1 2024: Beta release, Q2 2024: Full launch with Memphis-inspired marketing',
          background: 'memphis-pink',
          elements: []
        }
      ]
    }
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-memphis-coral to-memphis-purple p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-8 h-8" />
              <h2 className="text-3xl font-bold">Template Gallery</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="mt-2 text-white/90">Choose from our collection of Memphis-inspired presentation templates</p>
        </div>

        {/* Templates Grid */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <div
                key={template.id}
                className="group cursor-pointer bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-memphis-coral transition-all duration-300 transform hover:scale-105 overflow-hidden"
                onClick={() => onApplyTemplate(template)}
              >
                <div className="aspect-video bg-gradient-to-br from-memphis-pink to-memphis-yellow relative overflow-hidden">
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold text-lg">{template.name}</h3>
                    <p className="text-sm opacity-90">{template.slides.length} slides</p>
                  </div>
                  
                  {/* Memphis decorative elements */}
                  <div className="absolute top-4 right-4 w-6 h-6 bg-memphis-coral rounded-full opacity-60 animate-pulse"></div>
                  <div className="absolute top-8 right-12 w-4 h-4 bg-memphis-yellow transform rotate-45 opacity-40"></div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-memphis-purple mb-2">{template.name}</h3>
                  <p className="text-gray-600 text-sm">{template.description}</p>
                  
                  <button className="mt-4 w-full bg-gradient-to-r from-memphis-coral to-memphis-purple text-white py-2 px-4 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Use This Template
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplateGallery
