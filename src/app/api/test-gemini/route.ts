// Cursor: Test Gemini integration specifically
import { NextResponse } from 'next/server'
import { env } from '@/lib/env'

export async function GET() {
  try {
    console.log('🤖 Testing Gemini API connection...')

    // Test basic Gemini connection
    const { GoogleGenerativeAI } = await import('@google/generative-ai')
    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const testPrompt = "Summarize this legal concept in exactly 30 words: The basic structure doctrine prevents Parliament from amending the Constitution in ways that destroy its fundamental features."

    const result = await model.generateContent(testPrompt)
    const response = result.response.text()

    return NextResponse.json({
      success: true,
      message: 'Gemini API working!',
      data: {
        prompt: testPrompt,
        response: response,
        wordCount: response.split(' ').length
      }
    })

  } catch (error) {
    console.error('❌ Gemini test failed:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Gemini API failed',
      details: error instanceof Error ? error.message : 'Unknown error',
      troubleshooting: [
        'Check if GEMINI_API_KEY is correct in .env.local',
        'Verify API key has proper permissions',
        'Check if you have Gemini API quota remaining'
      ]
    }, { status: 500 })
  }
}
