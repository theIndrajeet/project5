// Cursor: Filters component for cases and news
'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { Filter, RotateCcw } from 'lucide-react'

interface FiltersProps {
  type: 'cases' | 'news'
  filters: {
    court?: string
    year?: string
    tag?: string
    source?: string
    topic?: string
    dateRange?: string
  }
  onFilterChange: (key: string, value: string) => void
  onClearFilters: () => void
  className?: string
}

export function Filters({ 
  type, 
  filters, 
  onFilterChange, 
  onClearFilters,
  className = "" 
}: FiltersProps) {
  const hasActiveFilters = Object.values(filters).some(value => value && value !== 'all')

  // Sample filter options - in Phase 3, these would come from the database
  const caseFilters = {
    courts: ['All Courts', 'SC', 'Delhi HC', 'Bombay HC', 'Calcutta HC', 'Madras HC'],
    years: ['All Years', '2024', '2023', '2022', '2021', '2020'],
    tags: ['All Tags', 'Constitutional Law', 'Contract Law', 'Criminal Law', 'Environmental Law', 'Corporate Law']
  }

  const newsFilters = {
    sources: ['All Sources', 'Bar & Bench', 'LiveLaw', 'Supreme Court Observer', 'Legally India', 'Indian Legal Live'],
    topics: ['All Topics', 'Supreme Court', 'High Court', 'Parliament', 'Data Protection', 'Environment'],
    dateRanges: ['All Time', 'Today', 'This Week', 'This Month', 'Last 3 Months']
  }

  return (
    <Card className={`bg-off-white border border-gray-200 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="small-text font-medium text-gray-700">
              Filter {type === 'cases' ? 'Cases' : 'News'}
            </span>
          </div>
          
          {hasActiveFilters && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClearFilters}
              className="gap-2 text-gray-600 hover:text-gray-800"
            >
              <RotateCcw className="w-3 h-3" />
              Clear
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {type === 'cases' ? (
            <>
              {/* Court Filter */}
              <Select 
                value={filters.court || 'all'} 
                onValueChange={(value) => onFilterChange('court', value)}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Court" />
                </SelectTrigger>
                <SelectContent>
                  {caseFilters.courts.map((court) => (
                    <SelectItem 
                      key={court} 
                      value={court === 'All Courts' ? 'all' : court}
                    >
                      {court}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Year Filter */}
              <Select 
                value={filters.year || 'all'} 
                onValueChange={(value) => onFilterChange('year', value)}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {caseFilters.years.map((year) => (
                    <SelectItem 
                      key={year} 
                      value={year === 'All Years' ? 'all' : year}
                    >
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Tag Filter */}
              <Select 
                value={filters.tag || 'all'} 
                onValueChange={(value) => onFilterChange('tag', value)}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Topic" />
                </SelectTrigger>
                <SelectContent>
                  {caseFilters.tags.map((tag) => (
                    <SelectItem 
                      key={tag} 
                      value={tag === 'All Tags' ? 'all' : tag}
                    >
                      {tag}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          ) : (
            <>
              {/* Source Filter */}
              <Select 
                value={filters.source || 'all'} 
                onValueChange={(value) => onFilterChange('source', value)}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent>
                  {newsFilters.sources.map((source) => (
                    <SelectItem 
                      key={source} 
                      value={source === 'All Sources' ? 'all' : source}
                    >
                      {source}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Topic Filter */}
              <Select 
                value={filters.topic || 'all'} 
                onValueChange={(value) => onFilterChange('topic', value)}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Topic" />
                </SelectTrigger>
                <SelectContent>
                  {newsFilters.topics.map((topic) => (
                    <SelectItem 
                      key={topic} 
                      value={topic === 'All Topics' ? 'all' : topic}
                    >
                      {topic}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Date Range Filter */}
              <Select 
                value={filters.dateRange || 'all'} 
                onValueChange={(value) => onFilterChange('dateRange', value)}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  {newsFilters.dateRanges.map((range) => (
                    <SelectItem 
                      key={range} 
                      value={range === 'All Time' ? 'all' : range}
                    >
                      {range}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          )}
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-200">
            {Object.entries(filters).map(([key, value]) => {
              if (!value || value === 'all') return null
              
              return (
                <Badge 
                  key={key}
                  variant="secondary"
                  className="gap-1 bg-teal-green/10 text-teal-green border-teal-green/20"
                >
                  {value}
                  <button 
                    onClick={() => onFilterChange(key, 'all')}
                    className="ml-1 hover:bg-teal-green/20 rounded-full p-0.5"
                  >
                    ×
                  </button>
                </Badge>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
