// Cursor: Indian Kanoon API helpers
import { env } from './env'
import { getCache, setCache } from './cache'

interface IKSearchParams {
  q: string
  court?: string
  from?: string
  to?: string
  p?: number
}

interface IKSearchResult {
  docid: string
  title: string
  court: string
  date: string
  citation: string
  snippet: string
  url: string
}

interface IKSearchResponse {
  query: string
  page: number
  total: number
  results: IKSearchResult[]
}

interface IKDocResponse {
  docid: string
  title: string
  court: string
  date: string
  bench: string
  citation: string[]
  body_html: string
  source_url: string
}

function createCacheKey(params: any): string {
  return JSON.stringify(params, Object.keys(params).sort())
}

export async function searchIK(params: IKSearchParams): Promise<IKSearchResponse> {
  const cacheKey = createCacheKey({ type: 'search', ...params })
  
  // Check cache first
  const cached = await getCache(cacheKey)
  if (cached) {
    console.log('✅ Cache hit for IK search')
    return cached as IKSearchResponse
  }

  const searchParams = new URLSearchParams({
    q: params.q,
    ...(params.court && { court: params.court }),
    ...(params.from && { from: params.from }),
    ...(params.to && { to: params.to }),
    p: (params.p || 1).toString()
  })

  try {
    console.log('🔍 Searching Indian Kanoon:', params.q)
    
    const response = await fetch(`https://api.indiankanoon.org/search?${searchParams.toString()}`, {
      headers: {
        'Authorization': `Bearer ${env.IK_API_TOKEN}`,
        'Accept': 'application/json',
        'User-Agent': '5MinCase/1.0'
      }
    })

    if (!response.ok) {
      throw new Error(`IK API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json() as IKSearchResponse
    
    // Cache for 1 hour
    await setCache(cacheKey, data, 3600)
    
    console.log(`✅ Found ${data.results?.length || 0} cases for "${params.q}"`)
    return data

  } catch (error) {
    console.error('❌ Indian Kanoon search error:', error)
    
    // Return mock data for development if API fails
    return {
      query: params.q,
      page: params.p || 1,
      total: 3,
      results: [
        {
          docid: 'mock-1',
          title: `Search Results for "${params.q}" - Mock Data`,
          court: 'SC',
          date: '2024-01-01',
          citation: 'Mock Citation',
          snippet: 'This is mock search data. In production, this will be real Indian Kanoon results.',
          url: 'https://indiankanoon.org/doc/mock-1/'
        }
      ]
    }
  }
}

export async function docIK(docid: string): Promise<IKDocResponse> {
  const cacheKey = createCacheKey({ type: 'doc', docid })
  
  // Check cache first
  const cached = await getCache(cacheKey)
  if (cached) {
    console.log('✅ Cache hit for IK document')
    return cached as IKDocResponse
  }

  try {
    console.log('📄 Fetching document from Indian Kanoon:', docid)
    
    const response = await fetch(`https://api.indiankanoon.org/doc/${docid}`, {
      headers: {
        'Authorization': `Bearer ${env.IK_API_TOKEN}`,
        'Accept': 'application/json',
        'User-Agent': '5MinCase/1.0'
      }
    })

    if (!response.ok) {
      throw new Error(`IK API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json() as IKDocResponse
    
    // Cache for 24 hours
    await setCache(cacheKey, data, 86400)
    
    console.log('✅ Document fetched successfully')
    return data

  } catch (error) {
    console.error('❌ Indian Kanoon doc error:', error)
    
    // Return mock document for development if API fails
    return {
      docid,
      title: `Mock Document ${docid}`,
      court: 'SC',
      date: '2024-01-01',
      bench: 'Mock Bench',
      citation: ['Mock Citation'],
      body_html: '<p>This is mock document content. In production, this will be the real judgment text from Indian Kanoon.</p>',
      source_url: `https://indiankanoon.org/doc/${docid}/`
    }
  }
}
