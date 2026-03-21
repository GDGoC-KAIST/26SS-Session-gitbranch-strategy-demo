export type DemoUser = {
  email: string;
  password: string;
  userId: string;
};

export type AuthResult =
  | { ok: true; userId: string }
  | { ok: false; error: string };
