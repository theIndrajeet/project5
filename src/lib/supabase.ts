// Cursor: Supabase client wrapper
import { createClient } from '@supabase/supabase-js'
import { env } from './env'

// Client-side Supabase client (for reads)
export const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

// Server-side Supabase client (for writes)
export const supabaseAdmin = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

// Database types (will be auto-generated in Phase 2)
export interface Database {
  public: {
    Tables: {
      cases: {
        Row: {
          id: string
          title: string
          court: string
          jurisdiction: string
          date_of_judgment: string
          source_url: string
          tldr_60: string
          brief_5min: string
          tags: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          court: string
          jurisdiction: string
          date_of_judgment: string
          source_url: string
          tldr_60: string
          brief_5min: string
          tags?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          court?: string
          jurisdiction?: string
          date_of_judgment?: string
          source_url?: string
          tldr_60?: string
          brief_5min?: string
          tags?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      news: {
        Row: {
          id: string
          headline: string
          source: string
          source_url: string
          published_date: string
          summary_100: string
          full_content: string
          key_takeaways: string[]
          topics: string[] | null
          scraped_at: string
          created_at: string
        }
        Insert: {
          id?: string
          headline: string
          source: string
          source_url: string
          published_date: string
          summary_100: string
          full_content: string
          key_takeaways: string[]
          topics?: string[] | null
          scraped_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          headline?: string
          source?: string
          source_url?: string
          published_date?: string
          summary_100?: string
          full_content?: string
          key_takeaways?: string[]
          topics?: string[] | null
          scraped_at?: string
          created_at?: string
        }
      }
      api_cache: {
        Row: {
          id: string
          cache_key: string
          payload: any
          expires_at: string
          created_at: string
        }
        Insert: {
          id?: string
          cache_key: string
          payload: any
          expires_at: string
          created_at?: string
        }
        Update: {
          id?: string
          cache_key?: string
          payload?: any
          expires_at?: string
          created_at?: string
        }
      }
    }
  }
}
