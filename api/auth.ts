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
