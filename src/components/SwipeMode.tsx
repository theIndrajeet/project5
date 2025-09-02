// Cursor: Swipe mode = full-screen card carousel
// Cursor: CaseCard props = {title, court, date, tldr_60, tags}
// Cursor: NewsCard props = {headline, source, date, summary_100}

'use client'

import { useState, useEffect, useCallback } from 'react'
import { SwipeModeProps, CaseCardProps, NewsCardProps } from '@/lib/types'
import { format } from 'date-fns'
import { 
  X, ChevronLeft, ChevronRight, 
  Bookmark, ExternalLink, Building2, 
  Globe, Calendar, Hash
} from 'lucide-react'

function CaseSwipeCard({ item }: { item: CaseCardProps }) {
  const formattedDate = format(new Date(item.date), 'dd MMM yyyy')
  
  return (
    <div className="swipe-card">
      {/* Header */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-sky-blue text-white">
            <Building2 className="w-4 h-4 mr-2" />
            {item.court}
          </span>
          <div className="flex items-center text-muted-foreground metadata">
            <Calendar className="w-4 h-4 mr-2" />
            {formattedDate}
          </div>
        </div>
        
        {/* Title */}
        <h1 className="headline-1 text-center px-4">
          {item.title}
        </h1>
        
        {/* TL;DR Block */}
        <div className="tldr-block mx-auto max-w-2xl">
          <p className="body-text text-lg text-center leading-relaxed">
            {item.tldr60}
          </p>
        </div>
        
        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3">
            {item.tags.map((tag) => (
              <span key={tag} className="tag-pill tag-active">
                <Hash className="w-3 h-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      
      {/* Actions */}
      <div className="flex gap-4">
        <button className="btn-primary flex-1 flex items-center justify-center gap-2">
          <Bookmark className="w-5 h-5" />
          Save to Library
        </button>
        <button className="btn-outline flex-1 flex items-center justify-center gap-2">
          <ExternalLink className="w-5 h-5" />
          Full Brief
        </button>
      </div>
    </div>
  )
}

function NewsSwipeCard({ item }: { item: NewsCardProps }) {
  const formattedDate = format(new Date(item.date), 'dd MMM yyyy')
  
  return (
    <div className="swipe-card">
      {/* Header */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-teal-green text-white">
            <Globe className="w-4 h-4 mr-2" />
            {item.source}
          </span>
          <div className="flex items-center text-muted-foreground metadata">
            <Calendar className="w-4 h-4 mr-2" />
            {formattedDate}
          </div>
        </div>
        
        {/* Headline */}
        <h1 className="headline-1 text-center px-4">
          {item.headline}
        </h1>
        
        {/* Summary Block */}
        <div className="bg-off-white rounded-xl p-6 mx-auto max-w-2xl">
          <p className="body-text text-lg text-center leading-relaxed">
            {item.summary100}
          </p>
        </div>
        
        {/* Topics */}
        {item.topics && item.topics.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3">
            {item.topics.map((topic) => (
              <span key={topic} className="tag-pill bg-bright-yellow/20 text-dark-gray border border-bright-yellow/40">
                {topic}
              </span>
            ))}
          </div>
        )}
      </div>
      
      {/* Actions */}
      <div className="flex gap-4">
        <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
          <ExternalLink className="w-5 h-5" />
          Read Full Article
        </button>
      </div>
    </div>
  )
}

export function SwipeMode({ items, type, onSwipe, onTap, onExit }: SwipeModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    if (isAnimating) return
    
    setIsAnimating(true)
    
    if (direction === 'left' && currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1)
      onSwipe(direction)
    } else if (direction === 'right' && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
      onSwipe(direction)
    }
    
    setTimeout(() => setIsAnimating(false), 300)
  }, [currentIndex, items.length, onSwipe, isAnimating])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) handleSwipe('left')
    if (isRightSwipe) handleSwipe('right')
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handleSwipe('right')
      if (e.key === 'ArrowRight') handleSwipe('left')
      if (e.key === 'Escape') onExit()
    }

    window.addEventListener('keydown', handleKeyPress)
    document.body.style.overflow = 'hidden'
    
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      document.body.style.overflow = 'unset'
    }
  }, [handleSwipe, onExit])

  if (items.length === 0) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="text-center">
          <p className="body-text text-muted-foreground mb-4">No items to display</p>
          <button onClick={onExit} className="btn-outline">
            Close
          </button>
        </div>
      </div>
    )
  }

  const currentItem = items[currentIndex]
  const progress = ((currentIndex + 1) / items.length) * 100

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-white via-off-white to-white z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <button 
          onClick={onExit}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-6 h-6 text-dark-gray" />
        </button>
        
        <div className="flex items-center gap-4">
          <span className="metadata font-semibold">
            {currentIndex + 1} / {items.length}
          </span>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleSwipe('right')}
              disabled={currentIndex === 0}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6 text-dark-gray" />
            </button>
            <button 
              onClick={() => handleSwipe('left')}
              disabled={currentIndex === items.length - 1}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6 text-dark-gray" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div 
        className="flex-1 p-8 overflow-y-auto"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className={`max-w-4xl mx-auto h-full transition-all duration-300 ${
          isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'
        }`}>
          {type === 'cases' ? (
            <CaseSwipeCard item={currentItem as CaseCardProps} />
          ) : (
            <NewsSwipeCard item={currentItem as NewsCardProps} />
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-gray-200">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-teal-green to-sky-blue"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-center mt-2 metadata text-muted-foreground">
          Swipe or use arrow keys • Tap card for details
        </p>
      </div>
    </div>
  )
}