import { createAuthClient } from "better-auth/react";

// baseURL defaults to the current origin, which is correct when the
// auth API is served by this Next.js app at /api/auth.
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession } = authClient;
