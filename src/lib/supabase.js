import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Basic validation to check if standard placeholders or empty strings are used
const isConfigured = supabaseUrl && supabaseKey &&
    supabaseUrl !== 'your_supabase_project_url_here' &&
    supabaseKey !== 'your_supabase_anon_key_here';

if (!isConfigured) {
    console.warn('Supabase is not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env');
}

export const supabase = isConfigured
    ? createClient(supabaseUrl, supabaseKey)
    : {
        from: () => ({
            select: () => Promise.resolve({ data: [], error: null }),
            insert: () => Promise.resolve({ data: null, error: new Error('Supabase not configured') }),
            delete: () => Promise.resolve({ error: new Error('Supabase not configured') }),
        })
    };
