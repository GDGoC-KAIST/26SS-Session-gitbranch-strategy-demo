import type { AuthResult, DemoUser } from "../types/auth";

const demoUsers: DemoUser[] = [
  {
    email: "teacher@example.com",
    password: "branching-101",
    userId: "user-1",
    displayName: "Branch Teacher",
  },
];

export function normalizeEmail(value: string): string {
  const normalizedValue = value.trim().toLowerCase();

  return normalizedValue;
}

function passwordsMatch(storedPassword: string, inputPassword: string): boolean {
  return storedPassword === inputPassword;
}

export function authenticateUser(email: string, password: string): AuthResult {
  const normalizedEmail = normalizeEmail(email);

  const match = demoUsers.find((user) => {
    return user.email === normalizedEmail && passwordsMatch(user.password, password);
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
    displayName: match.displayName,
  };
}

export function buildSessionToken(userId: string): string {
  return `demo-session-${userId}`;
}
