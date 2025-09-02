// Cursor: Core types for 5 Min Case

export interface Case {
  id: string
  title: string
  court: string
  jurisdiction: string
  date_of_judgment: string
  source_url: string
  tldr_60: string
  brief_5min: {
    issues: string[]
    holding: string
    reasoning: string[]
    ratio: string
    relief: string
  }
  tags: string[]
  created_at: string
  updated_at: string
}

export interface News {
  id: string
  headline: string
  source: string
  source_url: string
  published_date: string
  summary_100: string
  full_content: string
  key_takeaways: string[]
  topics: string[]
  scraped_at: string
  created_at: string
}

// Cursor: Component prop types
export interface CaseCardProps {
  id: string
  title: string
  court: string
  date: string
  tldr60: string
  tags?: string[]
  onClick?: () => void
}

export interface NewsCardProps {
  id: string
  headline: string
  source: string
  date: string
  summary100: string
  topics?: string[]
  onClick?: () => void
}

// Cursor: Swipe mode props
export interface SwipeModeProps {
  items: (CaseCardProps | NewsCardProps)[]
  type: 'cases' | 'news'
  onSwipe: (direction: 'left' | 'right') => void
  onTap: (id: string) => void
  onExit: () => void
}

export interface BriefReaderProps {
  tldr_60: string
  key_points: string[]
  brief_5min: {
    issues: string[]
    holding: string
    reasoning: string[]
    ratio: string
    relief: string
  }
}

export interface NewsReaderProps {
  headline: string
  source: string
  published_date: string
  summary_100: string
  full_content: string
  key_takeaways: string[]
  source_url: string
}
