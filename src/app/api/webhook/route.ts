import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

/**
 * Stripe webhook — verifies the signature and acknowledges events.
 * In v1 order confirmation is handled by Stripe's own receipt emails;
 * this endpoint is the hook point for future order handling.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  if (!secret || !signature) {
    return NextResponse.json(
      { error: "Webhook not configured." },
      { status: 400 },
    );
  }

  const payload = await request.text();
  try {
    const stripe = getStripe();
    const event = stripe.webhooks.constructEvent(payload, signature, secret);

    if (event.type === "checkout.session.completed") {
      // TODO-ADRIAN: persist/forward the order if needed beyond Stripe receipts.
      console.log("[webhook] checkout.session.completed", event.data.object.id);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature.";
    console.error("[webhook]", message);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
