// Cursor: Case detail page with real Supabase data
import { getCaseById } from '@/lib/database'
import { CaseDetailView } from '@/components/CaseDetailView'
import { notFound } from 'next/navigation'

interface CaseDetailPageProps {
  params: {
    id: string
  }
}

export default async function CaseDetailPage({ params }: CaseDetailPageProps) {
  try {
    // Cursor: fetch real case data from Supabase
    const caseData = await getCaseById(params.id)
    return <CaseDetailView caseData={caseData} />
  } catch (error) {
    notFound()
  }
}