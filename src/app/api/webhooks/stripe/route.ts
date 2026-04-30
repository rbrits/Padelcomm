import { NextResponse } from 'next/server';
// import Stripe from 'stripe';
// import { createClient } from '@/lib/supabase/server';

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' });

export async function POST(req: Request) {
  // const payload = await req.text();
  // const sig = req.headers.get('stripe-signature') as string;

  try {
    // const event = stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET!);
    
    // if (event.type === 'checkout.session.completed') {
    //   const session = event.data.object;
    //   const supabase = await createClient();
    //   
    //   // Update booking status to 'confirmed'
    //   await supabase
    //     .from('bookings')
    //     .update({ status: 'confirmed' })
    //     .eq('stripe_payment_id', session.id);
    // }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }
}
