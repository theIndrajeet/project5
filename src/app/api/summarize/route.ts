// Cursor: Gemini summarization
import { generateCaseSummary } from '@/lib/summary'
import { docIK } from '@/lib/ik'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const SummarizeRequestSchema = z.object({
  docid: z.string().min(1)
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { docid } = SummarizeRequestSchema.parse(body)

    console.log('📄 Summarizing document:', docid)

    // First, fetch the document from Indian Kanoon
    const document = await docIK(docid)

    // Then, generate summary with Gemini
    const summary = await generateCaseSummary(
      document.title,
      document.body_html,
      document.court,
      document.date
    )

    const response = {
      docid,
      ...summary
    }

    console.log('✅ Summary generated for document:', docid)
    return NextResponse.json(response)

  } catch (error) {
    console.error('❌ Summarize API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request format', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Summarization failed', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
