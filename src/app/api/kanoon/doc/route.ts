// Cursor: Indian Kanoon doc fetch
import { docIK } from '@/lib/ik'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const DocParamsSchema = z.object({
  docid: z.string().min(1)
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const params = DocParamsSchema.parse({
      docid: searchParams.get('docid')
    })

    const document = await docIK(params.docid)

    return NextResponse.json(document)

  } catch (error) {
    console.error('Doc API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid document ID', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Document fetch failed', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
