// Cursor: Test database connection via API route
import { testConnection, getCases, getNews } from '@/lib/database'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    console.log('🧪 Testing Supabase database connection...')

    // Test connection
    const isConnected = await testConnection()
    if (!isConnected) {
      return NextResponse.json({
        success: false,
        error: 'Database connection failed',
        instructions: [
          '1. Go to https://supabase.com/dashboard',
          '2. Open your project: jbdevpyjspffjsmkiymk',
          '3. Go to SQL Editor',
          '4. Run the SQL script from: supabase-schema.sql',
          '5. Verify tables are created: cases, news, api_cache'
        ]
      }, { status: 500 })
    }

    // Test cases table
    const cases = await getCases({ limit: 5 })
    
    // Test news table
    const news = await getNews({ limit: 5 })

    return NextResponse.json({
      success: true,
      message: 'Phase 2 database setup is working!',
      data: {
        casesCount: cases.length,
        newsCount: news.length,
        sampleCase: cases[0] || null,
        sampleNews: news[0] || null
      }
    })

  } catch (error) {
    console.error('Database test failed:', error)
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      instructions: [
        '1. Check if tables exist in Supabase dashboard',
        '2. Verify RLS policies are set correctly',
        '3. Ensure sample data was inserted',
        '4. Check environment variables in .env.local'
      ]
    }, { status: 500 })
  }
}
