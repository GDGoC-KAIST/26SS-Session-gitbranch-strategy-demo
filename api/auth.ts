import { authenticateUser } from "../lib/auth";

type LoginRequest = {
  email?: string;
  password?: string;
};

type LoginResponseBody =
  | {
      ok: true;
      message: string;
      userId: string;
    }
  | {
      ok: false;
      message: string;
    };

type LoginResponse = {
  status: number;
  body: LoginResponseBody;
};

export function loginRoute(body: LoginRequest): LoginResponse {
  const email = body.email?.trim();
  const password = body.password;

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

  return {
    status: 200,
    body: {
      ok: true,
      message: "Login successful.",
      userId: result.userId,
    },
  };
}
