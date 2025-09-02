// Cursor: NewsCard props = {headline, source, date, summary_100}
// Cursor: Use Merriweather for headlines, Inter for body
// Cursor: News summary ≤ 100 words

'use client'

import { NewsCardProps } from '@/lib/types'
import { format } from 'date-fns'
import { Calendar, Globe, ArrowUpRight } from 'lucide-react'

export function NewsCard({ 
  id,
  headline, 
  source, 
  date, 
  summary100,
  topics,
  onClick 
}: NewsCardProps) {
  const formattedDate = format(new Date(date), 'dd MMM yyyy')
  
  return (
    <article 
      className="news-card group cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.()
        }
      }}
    >
      {/* Source and Date */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center text-teal-green font-medium text-sm">
          <Globe className="w-3 h-3 mr-1" />
          {source}
        </div>
        <div className="flex items-center text-muted-foreground metadata">
          <Calendar className="w-3 h-3 mr-1" />
          {formattedDate}
        </div>
      </div>
      
      {/* Headline - Merriweather Bold */}
      <h3 className="headline-3 mb-4 line-clamp-2 group-hover:text-teal-green transition-colors duration-200">
        {headline}
      </h3>
      
      {/* Summary - Inter Regular */}
      <p className="body-text text-sm leading-relaxed mb-4 line-clamp-3">
        {summary100}
      </p>
      
      {/* Topics */}
      {topics && topics.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {topics.slice(0, 3).map((topic) => (
            <span 
              key={topic} 
              className="tag-pill bg-bright-yellow/10 text-dark-gray border border-bright-yellow/30"
            >
              {topic}
            </span>
          ))}
          {topics.length > 3 && (
            <span className="tag-pill bg-gray-100 text-gray-500 border-gray-200">
              +{topics.length - 3} more
            </span>
          )}
        </div>
      )}
      
      {/* Read More CTA */}
      <div className="flex items-center text-teal-green font-semibold text-sm group-hover:text-sky-blue transition-colors duration-200">
        <span>Read full article</span>
        <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
      </div>
    </article>
  )
}