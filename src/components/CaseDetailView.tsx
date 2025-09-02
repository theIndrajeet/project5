// Cursor: Case detail view component
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { BriefReader } from '@/components/BriefReader'
import { Case } from '@/lib/types'
import { ArrowLeft, BookmarkPlus, ExternalLink } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

interface CaseDetailViewProps {
  caseData: Case
}

export function CaseDetailView({ caseData }: CaseDetailViewProps) {
  const router = useRouter()
  const [isSaved, setIsSaved] = useState(false)

  const handleSaveToLibrary = () => {
    setIsSaved(true)
    toast.success('Case saved to your library!', {
      description: 'You can access it anytime from your saved cases.'
    })
  }

  const handleOpenSource = () => {
    window.open(caseData.source_url, '_blank')
    toast.info('Opening source document', {
      description: 'Redirecting to Indian Kanoon...'
    })
  }

  // Convert Supabase data to BriefReader format
  const briefData = {
    tldr_60: caseData.tldr_60,
    key_points: [], // Will be populated in Phase 3 with Gemini
    brief_5min: caseData.brief_5min
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={handleOpenSource}
            className="gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Open Source
          </Button>
          
          <Button
            onClick={handleSaveToLibrary}
            disabled={isSaved}
            className="gap-2 bg-teal-green hover:bg-teal-green/90"
          >
            <BookmarkPlus className="w-4 h-4" />
            {isSaved ? 'Saved' : 'Save to Library'}
          </Button>
        </div>
      </div>

      {/* Brief Reader */}
      <BriefReader {...briefData} />

      {/* Attribution */}
      <div className="mt-8 pt-6 border-t border-gray-200 text-center">
        <p className="small-text text-gray-500">
          Case data sourced from Indian Kanoon
        </p>
        <Button 
          variant="link" 
          onClick={handleOpenSource}
          className="text-teal-green hover:text-teal-green/80"
        >
          View original document
        </Button>
      </div>

      {/* Phase 2 Success Notice */}
      <div className="bg-teal-green/10 border border-teal-green/20 rounded-lg p-4 mt-8">
        <p className="small-text text-teal-800">
          <strong>Phase 2 Complete:</strong> This case is loaded from Supabase database! 
          In Phase 3, we'll add Indian Kanoon search and Gemini AI summarization.
        </p>
      </div>
    </div>
  )
}
