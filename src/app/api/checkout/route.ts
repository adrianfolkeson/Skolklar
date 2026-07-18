import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getProduct } from "@/lib/products";
import { STORE } from "@/lib/store";

type IncomingItem = { slug: string; qty: number };

/**
 * Creates a Stripe Checkout Session (test mode) with card + Klarna.
 * Prices are read server-side from the product files — never trusted
 * from the client — so the amount charged can't be tampered with.
 */
export async function POST(request: Request) {
  let body: { items?: IncomingItem[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ogiltig förfrågan." }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0) {
    return NextResponse.json({ error: "Varukorgen är tom." }, { status: 400 });
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let subtotal = 0;

  for (const { slug, qty } of items) {
    const quantity = Math.max(1, Math.floor(Number(qty) || 1));
    const product = await getProduct(slug);
    if (!product) {
      return NextResponse.json(
        { error: `Produkten "${slug}" hittades inte.` },
        { status: 400 },
      );
    }
    if (product.stock !== "in_stock") {
      return NextResponse.json(
        { error: `"${product.name}" är slut i lager.` },
        { status: 409 },
      );
    }
    subtotal += product.price_sek * quantity;
    lineItems.push({
      quantity,
      price_data: {
        currency: "sek",
        // Prices are stored incl. moms in whole kronor → to öre.
        unit_amount: product.price_sek * 100,
        product_data: {
          name: product.name,
          description: product.short,
        },
      },
    });
  }

  const freeShipping = subtotal >= STORE.shipping.freeThresholdSek;
  const shippingAmount = freeShipping ? 0 : STORE.shipping.flatFeeSek * 100;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card", "klarna"],
      line_items: lineItems,
      locale: "sv",
      billing_address_collection: "auto",
      shipping_address_collection: { allowed_countries: ["SE"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: freeShipping ? "Fri frakt" : "Standardfrakt",
            fixed_amount: { amount: shippingAmount, currency: "sek" },
            delivery_estimate: {
              minimum: { unit: "business_day", value: 1 },
              maximum: { unit: "business_day", value: 3 },
            },
          },
        },
      ],
      success_url: `${STORE.url}/tack?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${STORE.url}/varukorg`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Kunde inte starta betalningen.";
    // Fail loud in logs; return a clean message to the shopper.
    console.error("[checkout]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
