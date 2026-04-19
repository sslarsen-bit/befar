import { NextRequest, NextResponse } from 'next/server';
import { DEMO_QUOTES } from '@/lib/mock-data';

export async function POST(request: NextRequest) {
  // Demo mode: return success
  const body = await request.json();
  return NextResponse.json({
    quote: {
      id: 'quote-demo-' + Date.now(),
      ...body,
      status: 'sent',
      sent_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    },
  }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ quotes: DEMO_QUOTES });
}
