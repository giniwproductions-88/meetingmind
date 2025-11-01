import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// DEBUG: Let's see what we're getting
console.log('Supabase URL:', supabaseUrl)
console.log('Anon Key (first 20 chars):', supabaseAnonKey?.substring(0, 20))
console.log('Anon Key exists?', !!supabaseAnonKey)

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables!')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)