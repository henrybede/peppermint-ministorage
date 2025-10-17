import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: Request) {
  const { userId } = await req.json();
  const session = await stripe.identity.verificationSessions.create({
    type: 'document',
    options: { document: { require_id_number: true, require_live_capture: true, require_matching_selfie: true } },
    metadata: { userId }
  });
  return NextResponse.json({ client_secret: session.client_secret });
}
