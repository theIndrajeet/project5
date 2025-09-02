// Cursor: Indian Kanoon search proxy
import { searchIK } from '@/lib/ik'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const SearchParamsSchema = z.object({
  q: z.string().min(1),
  court: z.string().optional().nullable(),
  from: z.string().optional().nullable(),
  to: z.string().optional().nullable(),
  p: z.string().optional().nullable()
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const params = SearchParamsSchema.parse({
      q: searchParams.get('q'),
      court: searchParams.get('court'),
      from: searchParams.get('from'),
      to: searchParams.get('to'),
      p: searchParams.get('p')
    })

    // Clean up params - remove null values
    const cleanParams = {
      q: params.q,
      ...(params.court && { court: params.court }),
      ...(params.from && { from: params.from }),
      ...(params.to && { to: params.to }),
      ...(params.p && { p: parseInt(params.p) })
    }

    const results = await searchIK(cleanParams)

    return NextResponse.json(results)

  } catch (error) {
    console.error('Search API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid search parameters', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Search failed', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}