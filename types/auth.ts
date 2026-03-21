export type DemoUser = {
  email: string;
  password: string;
  userId: string;
};

export type AuthResult =
  | { ok: true; userId: string }
  | { ok: false; error: string };

export type LoginRequest = {
  email?: string;
  password?: string;
};

export type LoginResponse = {
  status: number;
  body:
    | {
        ok: true;
        message: string;
        userId: string;
      }
    | {
        ok: false;
        message: string;
      };
};
