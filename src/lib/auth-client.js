
import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  // Better Auth Next.js route-এর base URL।
  // Production-এ BETTER_AUTH_URL environment variable-এ deployed frontend URL দিতে হবে।
  baseURL:
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000",

  plugins: [jwtClient()],
});

// Auth Methods:
// signIn/signUp session cookie তৈরি করে।
// useSession current logged-in user/session দেয়।
// authClient.token() backend API-এর জন্য JWT token দেয়।
export const {
  signIn,
  signUp,
  useSession,
  signOut,
} = authClient;
