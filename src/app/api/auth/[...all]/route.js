// Better Auth server config.
// এই route-এর মাধ্যমে /api/auth/* সব auth request handle হবে।
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// POST login/register এবং GET session/token-related request handle করবে।
export const { POST, GET } = toNextJsHandler(auth);
