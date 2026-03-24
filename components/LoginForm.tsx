import type { LoginRequest } from "../types/auth";

type LoginFormProps = {
  title?: string;
  disabled?: boolean;
  submitting?: boolean;
  statusMessage?: string;
  initialEmail?: string;
};

export function LoginForm({
  title = "Sign in",
  disabled = false,
  submitting = false,
  statusMessage = "Use teacher@example.com / branching-101",
  initialEmail = "teacher@example.com",
}: LoginFormProps) {
  const defaultValues: Partial<LoginRequest> = {
    email: initialEmail,
  };

  return (
    <form aria-label="login form" data-state={submitting ? "submitting" : "idle"}>
      <h2>{title}</h2>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="teacher@example.com"
        defaultValue={defaultValues.email}
        disabled={disabled || submitting}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        placeholder="branching-101"
        disabled={disabled || submitting}
      />
      <label htmlFor="rememberMe">
        <input
          id="rememberMe"
          name="rememberMe"
          type="checkbox"
          defaultChecked
          disabled={disabled || submitting}
        />
        Keep me signed in
      </label>
      <button type="submit" disabled={disabled || submitting}>
        {submitting ? "Signing in..." : "Continue"}
      </button>
      <p role="status">{statusMessage}</p>
      <p>This is still a static demo component. No runtime is required.</p>
    </form>
  );
}
