// Cursor: Test all Phase 3 integrations
import { searchIK, docIK } from '@/lib/ik'
import { generateCaseSummary } from '@/lib/summary'
import { discoverLegalNews } from '@/lib/scraper'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const results = {
    indianKanoon: { status: 'pending', message: '', data: null },
    gemini: { status: 'pending', message: '', data: null },
    perplexity: { status: 'pending', message: '', data: null }
  }

  try {
    // Test 1: Indian Kanoon Search
    console.log('🔍 Testing Indian Kanoon search...')
    try {
      const searchResults = await searchIK({ q: 'contract law', p: 1 })
      results.indianKanoon = {
        status: 'success',
        message: `Found ${searchResults.results?.length || 0} results`,
        data: searchResults.results?.[0] || null
      }
    } catch (error) {
      results.indianKanoon = {
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
        data: null
      }
    }

    // Test 2: Gemini Summarization
    console.log('🤖 Testing Gemini summarization...')
    try {
      const mockHtml = '<p>This is a test judgment about contract law and damages under Section 73 of the Indian Contract Act.</p>'
      const summary = await generateCaseSummary(
        'Test Case for Gemini',
        mockHtml,
        'SC',
        '2024-01-01'
      )
      results.gemini = {
        status: 'success',
        message: `Generated summary with ${summary.tldr_60.split(' ').length} words`,
        data: { tldr_60: summary.tldr_60 }
      }
    } catch (error) {
      results.gemini = {
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
        data: null
      }
    }

    // Test 3: Perplexity Sonar News Discovery
    console.log('📰 Testing Perplexity Sonar...')
    try {
      const newsResults = await discoverLegalNews()
      results.perplexity = {
        status: 'success',
        message: `Discovered ${newsResults.length} news articles`,
        data: newsResults[0] || null
      }
    } catch (error) {
      results.perplexity = {
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error',
        data: null
      }
    }

    const allWorking = Object.values(results).every(r => r.status === 'success')

    return NextResponse.json({
      success: allWorking,
      message: allWorking ? 'All Phase 3 integrations working!' : 'Some integrations failed',
      results,
      nextSteps: allWorking ? [
        'Phase 3 is complete!',
        'All external APIs are working',
        'Ready for Phase 4: UI/UX testing'
      ] : [
        'Check API keys in .env.local',
        'Verify network connectivity',
        'Check API rate limits'
      ]
    })

  } catch (error) {
    console.error('❌ Integration test failed:', error)
    return NextResponse.json({
      success: false,
      error: 'Integration test failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
