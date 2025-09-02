// Cursor: Gemini helper + word cap enforcement
import { GoogleGenerativeAI } from '@google/generative-ai'
import { env } from './env'
import { validateTldr, validateNewsSummary } from './wordcount'
import { z } from 'zod'

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

const BriefSchema = z.object({
  issues: z.array(z.string()),
  holding: z.string(),
  reasoning: z.array(z.string()),
  ratio: z.string(),
  relief: z.string()
})

const CaseSummarySchema = z.object({
  tldr_60: z.string(),
  brief_5min: BriefSchema,
  key_points: z.array(z.string())
})

const NewsSummarySchema = z.object({
  summary_100: z.string(),
  key_takeaways: z.array(z.string()).length(3)
})

export type CaseSummary = z.infer<typeof CaseSummarySchema>
export type NewsSummary = z.infer<typeof NewsSummarySchema>

const CASE_SYSTEM_PROMPT = `You are a legal AI that creates structured case summaries for law students and practitioners.

CRITICAL RULES:
1. TL;DR must be EXACTLY 60 words or fewer - this is non-negotiable
2. Use clear, professional language accessible to law students
3. Focus on the core legal principles and practical impact
4. Return valid JSON only, no additional text

Format your response as JSON with this exact structure:
{
  "tldr_60": "60 words or fewer summarizing the case outcome and key legal principle",
  "brief_5min": {
    "issues": ["List of 2-4 key legal issues raised"],
    "holding": "The court's decision/ruling in 1-2 sentences",
    "reasoning": ["2-4 key points explaining the court's logic"],
    "ratio": "The legal principle/rule established (ratio decidendi)",
    "relief": "What remedy/relief was granted"
  },
  "key_points": ["3-5 practical takeaways for legal practitioners"]
}`

const NEWS_SYSTEM_PROMPT = `You are a legal news summarization AI that creates concise summaries for legal professionals.

CRITICAL RULES:
1. Summary must be EXACTLY 100 words or fewer - this is non-negotiable
2. Provide exactly 3 key takeaways - no more, no less
3. Focus on practical implications for legal practitioners
4. Use clear, professional language
5. Return valid JSON only, no additional text

Format your response as JSON with this exact structure:
{
  "summary_100": "100 words or fewer summarizing the news article and its legal significance",
  "key_takeaways": ["Takeaway 1", "Takeaway 2", "Takeaway 3"]
}`

export async function generateCaseSummary(
  title: string,
  bodyHtml: string,
  court: string,
  date: string
): Promise<CaseSummary> {
  const prompt = `
Case: ${title}
Court: ${court}
Date: ${date}

Full judgment text:
${bodyHtml.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()}

Generate a structured summary following the exact JSON format specified in the system prompt.
`

  try {
    console.log('🤖 Generating case summary with Gemini...')
    
    const result = await model.generateContent([
      { role: 'system', parts: [{ text: CASE_SYSTEM_PROMPT }] },
      { role: 'user', parts: [{ text: prompt }] }
    ])

    const responseText = result.response.text()
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    
    if (!jsonMatch) {
      throw new Error('No JSON found in Gemini response')
    }

    const parsed = JSON.parse(jsonMatch[0])
    let summary = CaseSummarySchema.parse(parsed)

    // Cursor: enforce TL;DR <= 60 words
    const tldrValidation = validateTldr(summary.tldr_60)
    if (!tldrValidation.valid) {
      console.log('⚠️ TL;DR too long, auto-shortening...')
      
      const shortenPrompt = `Shorten this to exactly 60 words or fewer while preserving the core meaning: "${summary.tldr_60}"`
      
      const shortenResult = await model.generateContent(shortenPrompt)
      const shortenedText = shortenResult.response.text().trim()
      
      const finalValidation = validateTldr(shortenedText)
      summary.tldr_60 = finalValidation.text
    }

    console.log('✅ Case summary generated successfully')
    return summary

  } catch (error) {
    console.error('❌ Gemini case summary error:', error)
    throw new Error('Failed to generate case summary')
  }
}

export async function generateNewsSummary(
  headline: string,
  fullContent: string,
  source: string
): Promise<NewsSummary> {
  const prompt = `
News Article: ${headline}
Source: ${source}

Full article content:
${fullContent}

Generate a concise summary following the exact JSON format specified in the system prompt.
`

  try {
    console.log('🤖 Generating news summary with Gemini...')
    
    const result = await model.generateContent([
      { role: 'system', parts: [{ text: NEWS_SYSTEM_PROMPT }] },
      { role: 'user', parts: [{ text: prompt }] }
    ])

    const responseText = result.response.text()
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    
    if (!jsonMatch) {
      throw new Error('No JSON found in Gemini response')
    }

    const parsed = JSON.parse(jsonMatch[0])
    let summary = NewsSummarySchema.parse(parsed)

    // Cursor: enforce news summary <= 100 words
    const summaryValidation = validateNewsSummary(summary.summary_100)
    if (!summaryValidation.valid) {
      console.log('⚠️ News summary too long, auto-shortening...')
      
      const shortenPrompt = `Shorten this to exactly 100 words or fewer while preserving the core meaning: "${summary.summary_100}"`
      
      const shortenResult = await model.generateContent(shortenPrompt)
      const shortenedText = shortenResult.response.text().trim()
      
      const finalValidation = validateNewsSummary(shortenedText)
      summary.summary_100 = finalValidation.text
    }

    console.log('✅ News summary generated successfully')
    return summary

  } catch (error) {
    console.error('❌ Gemini news summary error:', error)
    throw new Error('Failed to generate news summary')
  }
}
