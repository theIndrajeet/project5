// Cursor: News detail page
'use client'

import { Button } from '@/components/ui/button'
import { NewsReader } from '@/components/NewsReader'
import { mockNews } from '@/lib/mock-data'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface NewsDetailPageProps {
  params: {
    id: string
  }
}

export default function NewsDetailPage({ params }: NewsDetailPageProps) {
  const router = useRouter()
  
  // Find the news from mock data
  const newsData = mockNews.find(n => n.id === params.id)
  
  if (!newsData) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="heading-1 text-2xl mb-4">Article Not Found</h1>
        <p className="body-text text-gray-600 mb-6">
          The article you're looking for doesn't exist or may have been removed.
        </p>
        <Button onClick={() => router.push('/news')} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to News
        </Button>
      </div>
    )
  }

  // Convert mock data to NewsReader format
  const newsReaderData = {
    headline: newsData.headline,
    source: newsData.source,
    published_date: newsData.published_date,
    summary_100: newsData.summary_100,
    full_content: newsData.full_content,
    key_takeaways: newsData.key_takeaways,
    source_url: newsData.source_url
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </div>

      {/* News Reader */}
      <NewsReader {...newsReaderData} />

      {/* Phase 1 Notice */}
      <div className="bg-bright-orange/10 border border-bright-orange/20 rounded-lg p-4 mt-8">
        <p className="small-text text-orange-800">
          <strong>Phase 1:</strong> This news article is from mock data. 
          In Phase 3, we'll add Perplexity Sonar API for news discovery and web scraping for real articles.
        </p>
      </div>
    </div>
  )
}
