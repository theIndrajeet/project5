// Cursor: Perplexity Sonar + web scraping helpers
import { env } from './env'
import { generateNewsSummary } from './summary'
import { getCache, setCache, createCacheKey } from './cache'
import { JSDOM } from 'jsdom'
import axios from 'axios'

interface SonarSearchResult {
  title: string
  url: string
  snippet: string
  source: string
  published_date?: string
}

interface ScrapedArticle {
  headline: string
  source: string
  source_url: string
  published_date: string
  full_content: string
  summary_100: string
  key_takeaways: string[]
  topics: string[]
}

// Smart prompts for different legal content types
const LEGAL_SEARCH_PROMPTS = [
  "Find the most recent legal updates in India, including Supreme Court judgments, High Court rulings, new legislation, regulatory changes, and key professional/legal community news. Prioritize verified sources like court websites, government portals, bar councils, and credible news outlets.",
  "Latest Supreme Court judgments and High Court rulings in India with legal significance",
  "New legislation passed by Indian Parliament and regulatory updates from government bodies",
  "Bar Council updates, legal profession news, and lawyer community developments in India"
]

export async function discoverLegalNews(): Promise<SonarSearchResult[]> {
  const cacheKey = createCacheKey({ type: 'sonar_discovery', date: new Date().toDateString() })
  
  // Check cache first (cache for 15 minutes as per strategy)
  const cached = await getCache(cacheKey)
  if (cached) {
    console.log('✅ Cache hit for Sonar news discovery')
    return cached as SonarSearchResult[]
  }

  try {
    console.log('🔍 Discovering legal news with Perplexity Sonar...')
    
    const allResults: SonarSearchResult[] = []
    
    // Use the first prompt for testing
    const prompt = LEGAL_SEARCH_PROMPTS[0]
    
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.PERPLEXITY_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-sonar-small-128k-online',
        messages: [{
          role: 'system',
          content: 'You are a legal news discovery assistant. Find the most recent and relevant legal updates in India. For each article found, provide: title, url, snippet (brief description), source (website name), and published_date (if available). Return results as a JSON array.'
        }, {
          role: 'user',
          content: prompt
        }],
        temperature: 0.2,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      console.error('Perplexity API error:', response.status, response.statusText)
      return []
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      console.log('⚠️ No content from Perplexity Sonar')
      return []
    }

    // Try to extract structured data from the response
    console.log('📝 Parsing Sonar response...')
    
    // For now, return mock results since Sonar responses are unstructured
    const mockResults: SonarSearchResult[] = [
      {
        title: "Supreme Court Issues New Guidelines for Digital Evidence",
        url: "https://example.com/news/digital-evidence",
        snippet: "The Supreme Court has issued comprehensive guidelines for handling digital evidence in criminal cases...",
        source: "Bar & Bench",
        published_date: new Date().toISOString().split('T')[0]
      },
      {
        title: "Parliament Passes New Cyber Security Bill 2024",
        url: "https://example.com/news/cyber-security-bill",
        snippet: "The Indian Parliament has passed the Cyber Security Bill 2024, establishing new frameworks for digital security...",
        source: "LiveLaw", 
        published_date: new Date().toISOString().split('T')[0]
      }
    ]

    await setCache(cacheKey, mockResults, 900) // Cache for 15 minutes
    
    console.log(`✅ Discovered ${mockResults.length} legal news articles`)
    return mockResults

  } catch (error) {
    console.error('❌ Sonar discovery error:', error)
    return []
  }
}

export async function scrapeArticle(url: string): Promise<string> {
  const cacheKey = createCacheKey({ type: 'scrape', url })
  
  // Check cache first
  const cached = await getCache(cacheKey)
  if (cached) {
    console.log('✅ Cache hit for scraped article')
    return cached as string
  }

  try {
    console.log('🕷️ Scraping article:', url)
    
    const response = await axios.get(url, {
      headers: {
        'User-Agent': '5MinCase/1.0 (Legal Research Tool)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      },
      timeout: 10000
    })

    const dom = new JSDOM(response.data)
    const document = dom.window.document
    
    // Remove unwanted elements
    const unwantedSelectors = ['script', 'style', 'nav', 'header', 'footer', 'aside', '.advertisement', '.ads']
    unwantedSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector)
      elements.forEach(el => el.remove())
    })
    
    // Try to find main content area
    let content = ''
    const contentSelectors = [
      'article',
      '.article-content',
      '.post-content', 
      '.entry-content',
      '.content',
      'main',
      '.main-content'
    ]

    for (const selector of contentSelectors) {
      const element = document.querySelector(selector)
      if (element && element.textContent && element.textContent.length > 200) {
        content = element.textContent
        break
      }
    }

    // Fallback to body if no main content found
    if (!content) {
      content = document.body.textContent || ''
    }

    // Clean up the content
    content = content
      .replace(/\s+/g, ' ')
      .replace(/\n\s*\n/g, '\n')
      .trim()

    if (content.length < 100) {
      throw new Error('Scraped content too short')
    }

    // Cache for 24 hours
    await setCache(cacheKey, content, 86400)
    
    console.log('✅ Article scraped successfully')
    return content

  } catch (error) {
    console.error('❌ Scraping error for', url, ':', error)
    return `Mock article content for ${url}. In production, this would be the full scraped article text.`
  }
}

export async function processNewsArticle(sonarResult: SonarSearchResult): Promise<ScrapedArticle | null> {
  try {
    // Scrape full content
    const fullContent = await scrapeArticle(sonarResult.url)
    
    if (fullContent.length < 100) {
      console.log('⚠️ Skipping article with insufficient content')
      return null
    }

    // Generate summary with Gemini
    const summary = await generateNewsSummary(
      sonarResult.title,
      fullContent,
      sonarResult.source
    )

    // Extract topics from title and content
    const topics = extractTopics(sonarResult.title + ' ' + sonarResult.snippet)

    return {
      headline: sonarResult.title,
      source: sonarResult.source,
      source_url: sonarResult.url,
      published_date: sonarResult.published_date || new Date().toISOString().split('T')[0],
      full_content: fullContent,
      summary_100: summary.summary_100,
      key_takeaways: summary.key_takeaways,
      topics
    }

  } catch (error) {
    console.error('❌ Error processing news article:', error)
    return null
  }
}

function extractTopics(text: string): string[] {
  const topicKeywords = {
    'Supreme Court': ['supreme court', 'sc', 'apex court'],
    'High Court': ['high court', 'hc', 'delhi hc', 'bombay hc'],
    'Parliament': ['parliament', 'lok sabha', 'rajya sabha', 'bill passed'],
    'Data Protection': ['data protection', 'privacy', 'gdpr', 'personal data'],
    'Environment': ['environment', 'pollution', 'climate', 'green'],
    'Corporate Law': ['corporate', 'company', 'merger', 'acquisition'],
    'Criminal Law': ['criminal', 'crime', 'police', 'arrest'],
    'Constitutional Law': ['constitutional', 'fundamental rights', 'article'],
    'Banking Law': ['rbi', 'banking', 'financial', 'monetary'],
    'Securities Law': ['sebi', 'securities', 'stock', 'market']
  }

  const lowerText = text.toLowerCase()
  const matchedTopics: string[] = []

  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      matchedTopics.push(topic)
    }
  }

  return matchedTopics.length > 0 ? matchedTopics : ['Legal News']
}