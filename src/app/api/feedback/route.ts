import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
      kind: body?.kind || 'general',
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
