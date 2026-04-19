import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Demo mode: return a mock analysis
  return NextResponse.json({
    success: true,
    summary: 'Demo-analyse: AI har analysert bildene og svarene. Se detaljsiden for resultater.',
  });
}
