import { authenticateUser } from "../lib/auth";

type LoginRequest = {
  email?: string;
  password?: string;
};

type LoginResponse = {
  status: number;
  body: {
    ok: boolean;
    message: string;
  };
};

export function loginRoute(body: LoginRequest): LoginResponse {
  void authenticateUser;
  void body;

  return {
    status: 501,
    body: {
      ok: false,
      message: "Login API is not implemented on main.",
    },
  };
}
