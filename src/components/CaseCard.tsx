// Cursor: CaseCard props = {title, court, date, tldr_60, tags}
// Cursor: Apply Primary Dark Blue (#1C2F72) to headlines
// Cursor: TL;DR must be ≤ 60 words

'use client'

import { CaseCardProps } from '@/lib/types'
import { format } from 'date-fns'
import { Calendar, Building2, ArrowRight } from 'lucide-react'

export function CaseCard({ 
  id,
  title, 
  court, 
  date, 
  tldr60, 
  tags,
  onClick 
}: CaseCardProps) {
  const formattedDate = format(new Date(date), 'dd MMM yyyy')
  
  return (
    <article 
      className="case-card group cursor-pointer"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick?.()
        }
      }}
      aria-label={`Case: ${title}. Court: ${court}. Date: ${formattedDate}`}
    >
      {/* Court Badge */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-semibold bg-sky-blue/10 text-sky-blue border border-sky-blue/20">
          <Building2 className="w-3 h-3 mr-1" aria-hidden="true" />
          <span>{court}</span>
        </span>
        <div className="flex items-center text-muted-foreground metadata">
          <Calendar className="w-3 h-3 mr-1" aria-hidden="true" />
          <time dateTime={date}>{formattedDate}</time>
        </div>
      </div>
      
      {/* Title - Merriweather Bold */}
      <h3 className="headline-3 mb-3 sm:mb-4 line-clamp-2 group-hover:text-sky-blue transition-colors duration-200">
        {title}
      </h3>
      
      {/* TL;DR - Inter Regular */}
      <div className="tldr-block mb-3 sm:mb-4" role="region" aria-label="TL;DR Summary">
        <p className="body-text text-sm leading-relaxed">
          {tldr60}
        </p>
      </div>
      
      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3 sm:mb-4" role="list" aria-label="Tags">
          {tags.slice(0, 3).map((tag) => (
            <span 
              key={tag} 
              className="tag-pill tag-inactive"
              role="listitem"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span 
              className="tag-pill bg-gray-100 text-gray-500 border-gray-200"
              role="listitem"
              aria-label={`Plus ${tags.length - 3} more tags`}
            >
              +{tags.length - 3} more
            </span>
          )}
        </div>
      )}
      
      {/* Read More CTA */}
      <div className="flex items-center text-sky-blue font-semibold text-sm group-hover:text-teal-green transition-colors duration-200">
        <span>Read 5-min brief</span>
        <ArrowRight 
          className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" 
          aria-hidden="true"
        />
      </div>
    </article>
  )
}