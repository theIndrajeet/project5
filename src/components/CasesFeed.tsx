// Cursor: Cases feed with improved accessibility and responsiveness
'use client'

import { useState } from 'react'
import { CaseCard } from '@/components/CaseCard'
import { SwipeMode } from '@/components/SwipeMode'
import { Case, CaseCardProps } from '@/lib/types'
import { 
  Layers, SlidersHorizontal, TrendingUp, 
  Calendar, Building2, Hash, X
} from 'lucide-react'
import { useRouter } from 'next/navigation'

interface CasesFeedProps {
  cases: Case[]
}

export function CasesFeed({ cases }: CasesFeedProps) {
  const router = useRouter()
  const [viewMode, setViewMode] = useState<'grid' | 'swipe'>('grid')
  const [selectedCourt, setSelectedCourt] = useState<string>('all')
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [selectedTag, setSelectedTag] = useState<string>('all')
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Get unique values for filters
  const courts = Array.from(new Set(cases.map(c => c.court)))
  const years = Array.from(new Set(cases.map(c => new Date(c.date_of_judgment).getFullYear().toString())))
  const allTags = Array.from(new Set(cases.flatMap(c => c.tags || [])))

  // Filter cases
  const filteredCases = cases.filter(case_ => {
    if (selectedCourt !== 'all' && case_.court !== selectedCourt) return false
    if (selectedYear !== 'all' && !case_.date_of_judgment.includes(selectedYear)) return false
    if (selectedTag !== 'all' && !case_.tags?.includes(selectedTag)) return false
    return true
  })

  // Convert to component props
  const caseCards: CaseCardProps[] = filteredCases.map(case_ => ({
    id: case_.id,
    title: case_.title,
    court: case_.court,
    date: case_.date_of_judgment,
    tldr60: case_.tldr_60,
    tags: case_.tags || [],
    onClick: () => router.push(`/case/${case_.id}`)
  }))

  const handleSwipe = (direction: 'left' | 'right') => {
    if ('vibrate' in navigator) {
      navigator.vibrate(30)
    }
  }

  const handleTap = (id: string) => {
    router.push(`/case/${id}`)
  }

  const hasActiveFilters = selectedCourt !== 'all' || selectedYear !== 'all' || selectedTag !== 'all'

  if (viewMode === 'swipe') {
    return (
      <SwipeMode
        items={caseCards}
        type="cases"
        onSwipe={handleSwipe}
        onTap={handleTap}
        onExit={() => setViewMode('grid')}
      />
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with improved performance */}
      <div className="hero-gradient text-white transform-gpu">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif mb-4">
              5 Min Case
            </h1>
            <p className="text-lg sm:text-xl opacity-90 font-light">
              Fly through legal judgments like a feed, but leave smarter.
              60-word TL;DRs and 5-minute briefs for every case.
            </p>
          </div>
          
          {/* Responsive Stats Grid */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-6 sm:mt-8 max-w-2xl">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold">{cases.length}</div>
              <div className="text-xs sm:text-sm opacity-75">Cases</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold">{courts.length}</div>
              <div className="text-xs sm:text-sm opacity-75">Courts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold">{allTags.length}</div>
              <div className="text-xs sm:text-sm opacity-75">Topics</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* Controls Bar with better mobile design */}
        <div className="flex flex-col gap-4 mb-6 sm:mb-8 -mt-6 sm:-mt-8 relative z-10">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-4">
                {/* View Mode Toggle with ARIA labels */}
                <div role="group" aria-label="View mode selection">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'grid' 
                        ? 'bg-teal-green text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    title="Grid view"
                  >
                    <Layers className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('swipe')}
                    className={`p-2 rounded-lg transition-colors ml-2 ${
                      viewMode === 'swipe' 
                        ? 'bg-teal-green text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    aria-label="Swipe view"
                    aria-pressed={viewMode === 'swipe'}
                    title="Swipe view"
                  >
                    <TrendingUp className="w-5 h-5 rotate-90" />
                  </button>
                </div>
              </div>
              
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors sm:hidden"
                aria-label="Toggle filters"
                aria-expanded={filtersOpen}
              >
                <SlidersHorizontal className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-600">Filters</span>
                {hasActiveFilters && (
                  <span className="w-2 h-2 bg-teal-green rounded-full"></span>
                )}
              </button>
              
              {/* Desktop Filter Label */}
              <div className="hidden sm:flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-medium text-gray-600">Filters</span>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Filters with better keyboard navigation */}
        <div className={`${filtersOpen ? 'block' : 'hidden sm:flex'} flex-wrap gap-3 mb-6 sm:mb-8`}>
          {/* Court Filter */}
          <div className="relative w-full sm:w-auto">
            <label htmlFor="court-filter" className="sr-only">Filter by court</label>
            <select
              id="court-filter"
              value={selectedCourt}
              onChange={(e) => setSelectedCourt(e.target.value)}
              className="filter-select"
              aria-label="Filter by court"
            >
              <option value="all">All Courts</option>
              {courts.map(court => (
                <option key={court} value={court}>{court}</option>
              ))}
            </select>
            <Building2 className="filter-icon" aria-hidden="true" />
          </div>

          {/* Year Filter */}
          <div className="relative w-full sm:w-auto">
            <label htmlFor="year-filter" className="sr-only">Filter by year</label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="filter-select"
              aria-label="Filter by year"
            >
              <option value="all">All Years</option>
              {years.sort((a, b) => parseInt(b) - parseInt(a)).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <Calendar className="filter-icon" aria-hidden="true" />
          </div>

          {/* Tag Filter */}
          <div className="relative w-full sm:w-auto">
            <label htmlFor="tag-filter" className="sr-only">Filter by topic</label>
            <select
              id="tag-filter"
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="filter-select"
              aria-label="Filter by topic"
            >
              <option value="all">All Topics</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
            <Hash className="filter-icon" aria-hidden="true" />
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={() => {
                setSelectedCourt('all')
                setSelectedYear('all')
                setSelectedTag('all')
                setFiltersOpen(false)
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors text-sm font-medium w-full sm:w-auto justify-center"
              aria-label="Clear all filters"
            >
              <X className="w-4 h-4" />
              Clear filters
            </button>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4 sm:mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-dark-gray">{caseCards.length}</span> case{caseCards.length !== 1 ? 's' : ''}
            {hasActiveFilters && ' (filtered)'}
          </p>
        </div>

        {/* Responsive Cases Grid */}
        {caseCards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {caseCards.map((caseCard) => (
              <CaseCard key={caseCard.id} {...caseCard} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Layers className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="headline-3 mb-2">No cases found</h3>
            <p className="body-text text-muted-foreground max-w-md mx-auto">
              {hasActiveFilters 
                ? "Try adjusting your filters to see more results."
                : "There are no cases in the database yet."}
            </p>
            {hasActiveFilters && (
              <button
                onClick={() => {
                  setSelectedCourt('all')
                  setSelectedYear('all')
                  setSelectedTag('all')
                }}
                className="btn-outline mt-6"
                aria-label="Clear all filters"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}