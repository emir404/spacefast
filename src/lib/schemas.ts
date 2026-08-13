import { z } from "zod";

/**
 * Shared between the client form and the server action, so validation can never
 * drift between the two. The client gets instant feedback; the server re-runs
 * the same parse because client-side validation is not a trust boundary.
 */
export const subscribeSchema = z.object({
  email: z.email("Enter a valid email address."),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
