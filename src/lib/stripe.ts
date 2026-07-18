import "server-only";
import Stripe from "stripe";

/**
 * Lazily-created Stripe client. Throws a clear error if the secret key is
 * missing so checkout fails loud rather than silently (project.md).
 */
let client: Stripe | null = null;

export function getStripe(): Stripe {
  if (client) return client;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY saknas. Lägg till den i .env.local (TODO-ADRIAN).",
    );
  }
  client = new Stripe(key);
  return client;
}
