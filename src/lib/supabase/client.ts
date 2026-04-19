// Supabase browser client
// In demo mode, this is unused. In production, uncomment the import.
// import { createBrowserClient } from '@supabase/ssr';
// import type { Database } from '@/types/database';

export function createClient() {
  // Demo mode stub
  return null as any;
  // Production:
  // return createBrowserClient<Database>(
  //   process.env.NEXT_PUBLIC_SUPABASE_URL!,
  //   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  // );
}
