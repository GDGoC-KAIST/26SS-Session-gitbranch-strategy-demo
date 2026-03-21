import { authenticateUser, buildSessionToken } from "../lib/auth";
import type { LoginRequest, LoginResponse } from "../types/auth";

export function loginRoute(body: LoginRequest): LoginResponse {
  const email = body.email?.trim();
  const password = body.password;
  const rememberMe = Boolean(body.rememberMe);

  if (!email || !password) {
    return {
      status: 400,
      body: {
        ok: false,
        message: "Email and password are required.",
      },
    };
  }

  const result = authenticateUser(email, password);

  if (!result.ok) {
    return {
      status: 401,
      body: {
        ok: false,
        message: result.error,
      },
    };
  }

  const message = rememberMe
    ? "Login successful. Session will persist."
    : "Login successful.";

  return {
    status: 200,
    body: {
      ok: true,
      message,
      userId: result.userId,
      displayName: result.displayName,
      token: buildSessionToken(result.userId),
      rememberMe,
    },
  };
}
