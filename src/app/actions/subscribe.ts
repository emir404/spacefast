"use server";

import { type SubscribeInput, subscribeSchema } from "@/lib/schemas";

export type SubscribeResult = { ok: true } | { ok: false; error: string };

/**
 * Waitlist signup.
 *
 * The transport, validation, and error contract are wired; the persistence step
 * is not. Drop the real call (ESP, database, CRM) where marked — everything
 * around it, including the client form, already works against this signature.
 */
export async function subscribe(
  input: SubscribeInput,
): Promise<SubscribeResult> {
  const parsed = subscribeSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Enter a valid email address." };
  }

  try {
    // TODO: persist parsed.data.email — e.g. Resend audience, Loops, or a DB row.
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
