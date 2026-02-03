import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Ensure environment variables are checked in a way that doesn't crash build if missing, 
// but warns in console during dev.
if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase URL or Key is missing. Database features will not work.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
