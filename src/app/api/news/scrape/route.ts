// Cursor: Perplexity Sonar + scraping
import { discoverLegalNews, processNewsArticle } from '@/lib/scraper'
import { saveNews } from '@/lib/database'
import { supabaseAdmin } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    console.log('🚀 Starting news discovery and scraping...')

    // Discover news with Perplexity Sonar
    const discoveredNews = await discoverLegalNews()
    
    if (discoveredNews.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No new legal news discovered',
        processed: 0
      })
    }

    console.log(`📰 Discovered ${discoveredNews.length} news articles`)

    let processed = 0
    const results = []

    // Process each discovered article
    for (const newsItem of discoveredNews.slice(0, 5)) { // Limit to 5 for testing
      try {
        console.log('📄 Processing:', newsItem.title)
        
        // Check if we already have this article (by URL)
        const { data: existing } = await supabaseAdmin
          .from('news')
          .select('id')
          .eq('source_url', newsItem.url)
          .single()

        if (existing) {
          console.log('⏭️ Article already exists, skipping')
          continue
        }

        // Process the article
        const processedArticle = await processNewsArticle(newsItem)
        
        if (processedArticle) {
          // Save to database
          const saved = await saveNews(processedArticle)
          results.push(saved)
          processed++
          
          console.log('✅ Saved article:', processedArticle.headline.substring(0, 50) + '...')
        }

      } catch (error) {
        console.error('❌ Error processing article:', newsItem.title, error)
        continue
      }
    }

    return NextResponse.json({
      success: true,
      message: `Successfully processed ${processed} news articles`,
      discovered: discoveredNews.length,
      processed,
      articles: results.map(r => ({ id: r.id, headline: r.headline }))
    })

  } catch (error) {
    console.error('❌ News scraping error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'News scraping failed', 
        message: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    )
  }
}