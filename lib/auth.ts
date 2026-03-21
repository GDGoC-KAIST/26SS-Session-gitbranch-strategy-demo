export type AuthResult =
  | { ok: true; userId: string }
  | { ok: false; error: string };

const demoUsers = [
  {
    email: "teacher@example.com",
    password: "branching-101",
    userId: "user-1",
  },
];

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function authenticateUser(email: string, password: string): AuthResult {
  const normalizedEmail = normalizeEmail(email);

  const match = demoUsers.find((user) => {
    return user.email === normalizedEmail && user.password === password;
  });

  if (!match) {
    return {
      ok: false,
      error: "Invalid email or password.",
    };
  }

  return {
    ok: true,
    userId: match.userId,
  };
}
