// Cursor: Word count + enforce limits
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length
}

export function enforceWordLimit(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/)
  if (words.length <= maxWords) return text
  
  return words.slice(0, maxWords).join(' ') + '...'
}

// Cursor: enforce TL;DR <= 60 words
export function validateTldr(tldr: string): { valid: boolean; wordCount: number; text: string } {
  const wordCount = countWords(tldr)
  const valid = wordCount <= 60
  const text = valid ? tldr : enforceWordLimit(tldr, 60)
  
  return { valid, wordCount, text }
}

// Cursor: enforce news summary <= 100 words
export function validateNewsSummary(summary: string): { valid: boolean; wordCount: number; text: string } {
  const wordCount = countWords(summary)
  const valid = wordCount <= 100
  const text = valid ? summary : enforceWordLimit(summary, 100)
  
  return { valid, wordCount, text }
}
