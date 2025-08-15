export interface SlideElement {
  id: string
  type: 'text' | 'image' | 'shape'
  x: number
  y: number
  width: number
  height: number
  content?: string
  src?: string
  color?: string
  rotation?: number
}

export interface SlideData {
  id: string
  title: string
  content: string
  background: string
  elements: SlideElement[]
}

export interface Template {
  id: string
  name: string
  description: string
  thumbnail: string
  slides: SlideData[]
}
