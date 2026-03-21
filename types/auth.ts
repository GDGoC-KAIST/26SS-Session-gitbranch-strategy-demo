export type DemoUser = {
  email: string;
  password: string;
  userId: string;
  displayName: string;
};

export type AuthResult =
  | {
      ok: true;
      userId: string;
      displayName: string;
    }
  | {
      ok: false;
      error: string;
    };

export type LoginRequest = {
  email?: string;
  password?: string;
  rememberMe?: boolean;
};

export type LoginResponse = {
  status: number;
  body:
    | {
        ok: true;
        message: string;
        userId: string;
        displayName: string;
        token: string;
        rememberMe: boolean;
      }
    | {
        ok: false;
        message: string;
      };
};
