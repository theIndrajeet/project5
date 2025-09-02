// Cursor: News feed + swipe mode
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { NewsCard } from '@/components/NewsCard'
import { Filters } from '@/components/Filters'
import { SwipeMode } from '@/components/SwipeMode'
import { mockNews } from '@/lib/mock-data'
import { NewsCardProps } from '@/lib/types'
import { Smartphone, Newspaper } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function NewsPage() {
  const router = useRouter()
  const [filters, setFilters] = useState({})
  const [viewMode, setViewMode] = useState<'grid' | 'swipe'>('grid')

  // Convert mock data to component props format
  const newsCards: NewsCardProps[] = mockNews.map(news => ({
    id: news.id,
    headline: news.headline,
    source: news.source,
    date: news.published_date,
    summary100: news.summary_100,
    topics: news.topics,
    onClick: () => router.push(`/news/${news.id}`)
  }))

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleClearFilters = () => {
    setFilters({})
  }

  const handleSwipe = (direction: 'left' | 'right') => {
    // Handle swipe logic
    console.log('Swiped:', direction)
  }

  const handleTap = (id: string) => {
    router.push(`/news/${id}`)
  }

  if (viewMode === 'swipe') {
    return (
      <SwipeMode
        items={newsCards}
        type="news"
        onSwipe={handleSwipe}
        onTap={handleTap}
        onExit={() => setViewMode('grid')}
      />
    )
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-1 text-2xl md:text-3xl">Legal News</h1>
          <p className="small-text text-gray-600 mt-1">
            {newsCards.length} recent legal updates with key takeaways
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode('swipe')}
            className="gap-2"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Swipe Mode</span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Filters
        type="news"
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsCards.map((newsCard) => (
          <NewsCard key={newsCard.id} {...newsCard} />
        ))}
      </div>

      {/* Empty State */}
      {newsCards.length === 0 && (
        <div className="text-center py-12">
          <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="heading-3 text-gray-600 mb-2">No news found</h3>
          <p className="small-text text-gray-500">
            Try adjusting your filters or check back later for new updates.
          </p>
        </div>
      )}

      {/* Phase 1 Notice */}
      <div className="bg-sky-blue/10 border border-sky-blue/20 rounded-lg p-4 mt-8">
        <p className="small-text text-blue-800">
          <strong>Phase 1:</strong> This is the frontend with mock news data. 
          In Phase 3, we'll add Perplexity Sonar API for news discovery and web scraping for full articles.
        </p>
      </div>
    </div>
  )
}
