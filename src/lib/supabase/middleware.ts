// Supabase middleware for session management
// In demo mode, this is unused.

import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  return NextResponse.next();
}
