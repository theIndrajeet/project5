// Cursor: Simple database test
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Test environment variables first
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    
    console.log('Environment check:')
    console.log('Supabase URL:', supabaseUrl ? 'Set ✅' : 'Missing ❌')
    console.log('Anon Key:', anonKey ? 'Set ✅' : 'Missing ❌')
    console.log('Service Key:', serviceKey ? 'Set ✅' : 'Missing ❌')

    if (!supabaseUrl || !anonKey || !serviceKey) {
      return NextResponse.json({
        success: false,
        error: 'Environment variables missing',
        details: {
          supabaseUrl: !!supabaseUrl,
          anonKey: !!anonKey,
          serviceKey: !!serviceKey
        }
      })
    }

    // Test direct Supabase connection
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(supabaseUrl, anonKey)
    
    // Simple query to test connection
    const { data, error, count } = await supabase
      .from('cases')
      .select('id, title', { count: 'exact' })
      .limit(1)

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({
        success: false,
        error: 'Database query failed',
        details: error
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Database connection working!',
      data: {
        casesCount: count,
        sampleCase: data?.[0] || null
      }
    })

  } catch (error) {
    console.error('Test failed:', error)
    return NextResponse.json({
      success: false,
      error: 'Connection test failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}
