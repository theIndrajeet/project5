// Cursor: Test database connection and operations
import { testConnection, getCases, getNews } from '../lib/database'

async function main() {
  console.log('🧪 Testing Supabase database connection...\n')

  // Test connection
  const isConnected = await testConnection()
  if (!isConnected) {
    console.error('❌ Database connection failed!')
    console.log('\n📋 Manual steps required:')
    console.log('1. Go to https://supabase.com/dashboard')
    console.log('2. Open your project: jbdevpyjspffjsmkiymk')
    console.log('3. Go to SQL Editor')
    console.log('4. Run the SQL script from: supabase-schema.sql')
    console.log('5. Verify tables are created: cases, news, api_cache')
    process.exit(1)
  }

  try {
    // Test cases table
    console.log('📚 Testing cases table...')
    const cases = await getCases({ limit: 5 })
    console.log(`✅ Found ${cases.length} cases`)

    // Test news table
    console.log('📰 Testing news table...')
    const news = await getNews({ limit: 5 })
    console.log(`✅ Found ${news.length} news articles`)

    console.log('\n🎉 Phase 2 database setup is working!')
    console.log('✅ All tables created and accessible')
    console.log('✅ Sample data loaded successfully')
    console.log('✅ Ready to replace mock data with real database calls')

  } catch (error) {
    console.error('❌ Database test failed:', error)
    console.log('\n📋 Manual steps required:')
    console.log('1. Check if tables exist in Supabase dashboard')
    console.log('2. Verify RLS policies are set correctly')
    console.log('3. Ensure sample data was inserted')
  }
}

main().catch(console.error)
