// Cursor: Home feed with modern brand design
import { CasesFeed } from '@/components/CasesFeed'
import { supabase } from '@/lib/supabase'

export default async function HomePage() {
  
  // Fetch cases from Supabase
  const { data: cases, error } = await supabase
    .from('cases')
    .select('*')
    .order('date_of_judgment', { ascending: false })
    .limit(20)

  if (error) {
    console.error('Error fetching cases:', error)
  }

  return <CasesFeed cases={cases || []} />
}