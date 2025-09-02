// Cursor: Database operations for cases and news
import { supabase, supabaseAdmin } from './supabase'
import { Case, News } from './types'

// Cases operations
export async function getCases(filters?: {
  court?: string
  year?: string
  tag?: string
  limit?: number
  offset?: number
}) {
  let query = supabase
    .from('cases')
    .select('*')
    .order('date_of_judgment', { ascending: false })

  if (filters?.court && filters.court !== 'all') {
    query = query.eq('court', filters.court)
  }

  if (filters?.year && filters.year !== 'all') {
    const year = parseInt(filters.year)
    query = query
      .gte('date_of_judgment', `${year}-01-01`)
      .lte('date_of_judgment', `${year}-12-31`)
  }

  if (filters?.tag && filters.tag !== 'all') {
    query = query.contains('tags', [filters.tag])
  }

  if (filters?.limit) {
    query = query.limit(filters.limit)
  }

  if (filters?.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 20) - 1)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching cases:', error)
    throw new Error('Failed to fetch cases')
  }

  return data?.map(row => ({
    ...row,
    brief_5min: typeof row.brief_5min === 'string' 
      ? JSON.parse(row.brief_5min) 
      : row.brief_5min
  })) as Case[]
}

export async function getCaseById(id: string) {
  const { data, error } = await supabase
    .from('cases')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching case:', error)
    throw new Error('Case not found')
  }

  return {
    ...data,
    brief_5min: typeof data.brief_5min === 'string' 
      ? JSON.parse(data.brief_5min) 
      : data.brief_5min
  } as Case
}

export async function saveCase(caseData: Omit<Case, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabaseAdmin
    .from('cases')
    .insert([{
      ...caseData,
      brief_5min: JSON.stringify(caseData.brief_5min)
    }])
    .select()
    .single()

  if (error) {
    console.error('Error saving case:', error)
    throw new Error('Failed to save case')
  }

  return data
}

// News operations
export async function getNews(filters?: {
  source?: string
  topic?: string
  dateRange?: string
  limit?: number
  offset?: number
}) {
  let query = supabase
    .from('news')
    .select('*')
    .order('published_date', { ascending: false })

  if (filters?.source && filters.source !== 'all') {
    query = query.eq('source', filters.source)
  }

  if (filters?.topic && filters.topic !== 'all') {
    query = query.contains('topics', [filters.topic])
  }

  if (filters?.dateRange && filters.dateRange !== 'all') {
    const today = new Date()
    let startDate: Date

    switch (filters.dateRange) {
      case 'Today':
        startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate())
        break
      case 'This Week':
        startDate = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case 'This Month':
        startDate = new Date(today.getFullYear(), today.getMonth(), 1)
        break
      case 'Last 3 Months':
        startDate = new Date(today.getFullYear(), today.getMonth() - 3, 1)
        break
      default:
        startDate = new Date(0)
    }

    query = query.gte('published_date', startDate.toISOString().split('T')[0])
  }

  if (filters?.limit) {
    query = query.limit(filters.limit)
  }

  if (filters?.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 20) - 1)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching news:', error)
    throw new Error('Failed to fetch news')
  }

  return data as News[]
}

export async function getNewsById(id: string) {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching news:', error)
    throw new Error('News not found')
  }

  return data as News
}

export async function saveNews(newsData: Omit<News, 'id' | 'created_at'>) {
  const { data, error } = await supabaseAdmin
    .from('news')
    .insert([newsData])
    .select()
    .single()

  if (error) {
    console.error('Error saving news:', error)
    throw new Error('Failed to save news')
  }

  return data
}

// Cache operations
export async function getCache(key: string) {
  const { data, error } = await supabase
    .from('api_cache')
    .select('*')
    .eq('cache_key', key)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (error || !data) {
    return null
  }

  return data.payload
}

export async function setCache(key: string, payload: any, ttlSeconds: number) {
  const expiresAt = new Date(Date.now() + ttlSeconds * 1000)

  const { error } = await supabaseAdmin
    .from('api_cache')
    .upsert([{
      cache_key: key,
      payload,
      expires_at: expiresAt.toISOString()
    }])

  if (error) {
    console.error('Error setting cache:', error)
  }
}

// Test database connection
export async function testConnection() {
  try {
    const { data, error } = await supabase
      .from('cases')
      .select('count(*)', { count: 'exact', head: true })

    if (error) {
      throw error
    }

    console.log('✅ Supabase connection successful')
    return true
  } catch (error) {
    console.error('❌ Supabase connection failed:', error)
    return false
  }
}
