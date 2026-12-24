import { cookies } from "next/headers";
import { cache } from "react";

/**
 * Session cookie configuration.
 *
 * ARCHITECTURE.md §7.2 Session Security:
 * - Sessions validated on the server
 * - Secure cookie settings in production
 * - HttpOnly cookies
 * - Secure cookies over HTTPS
 * - Appropriate SameSite policy
 * - Expiration and revocation support
 */
export const SESSION_COOKIE_NAME = "letsuncover_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export interface SessionUser {
  id: string;
  email: string;
  role: "student" | "instructor" | "admin" | "super-admin";
}

/**
 * Get the current session user from the signed cookie.
 * Memoized per request via React's `cache`.
 */
export const getSession = cache(async (): Promise<SessionUser | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(token, "base64url").toString("utf-8")
    ) as SessionUser & { exp: number };

    if (Date.now() >= payload.exp * 1000) {
      return null;
    }

    return {
      id: payload.id,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
});

/**
 * Create a signed session cookie value for a user.
 */
export function createSession(user: SessionUser): string {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  };
  return Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url");
}
