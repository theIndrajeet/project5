// Cursor: Cache helpers using Supabase api_cache table
import { supabaseAdmin } from './supabase'
import crypto from 'crypto'

export async function getCache(key: string): Promise<any | null> {
  try {
    const hashedKey = crypto.createHash('sha256').update(key).digest('hex')
    
    const { data, error } = await supabaseAdmin
      .from('api_cache')
      .select('*')
      .eq('cache_key', hashedKey)
      .gt('expires_at', new Date().toISOString())
      .single()

    if (error || !data) {
      return null
    }

    console.log('✅ Cache hit for key:', key.substring(0, 50) + '...')
    return data.payload

  } catch (error) {
    console.error('Cache get error:', error)
    return null
  }
}

export async function setCache(key: string, payload: any, ttlSeconds: number): Promise<void> {
  try {
    const hashedKey = crypto.createHash('sha256').update(key).digest('hex')
    const expiresAt = new Date(Date.now() + ttlSeconds * 1000)

    const { error } = await supabaseAdmin
      .from('api_cache')
      .upsert([{
        cache_key: hashedKey,
        payload,
        expires_at: expiresAt.toISOString()
      }])

    if (error) {
      console.error('Cache set error:', error)
    } else {
      console.log('✅ Cached for', ttlSeconds, 'seconds:', key.substring(0, 50) + '...')
    }

  } catch (error) {
    console.error('Cache set error:', error)
  }
}

export function createCacheKey(params: Record<string, any>): string {
  return JSON.stringify(params, Object.keys(params).sort())
}
