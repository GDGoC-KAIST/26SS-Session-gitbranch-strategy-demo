import type { LoginRequest } from "../types/auth";

type LoginFormProps = {
  title?: string;
  disabled?: boolean;
  submitting?: boolean;
  statusMessage?: string;
  submitLabel?: string;
  initialEmail?: string;
};

export function LoginForm({
  title = "Sign in",
  disabled = false,
  submitting = false,
  statusMessage = "No submission yet.",
  submitLabel = "Continue",
  initialEmail = "teacher@example.com",
}: LoginFormProps) {
  const defaultValues: Partial<LoginRequest> = {
    email: initialEmail,
    rememberMe: true,
  };

  const buttonLabel = submitting ? "Signing in..." : submitLabel;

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
          defaultChecked={defaultValues.rememberMe}
          disabled={disabled || submitting}
        />
        Keep me signed in
      </label>
      <button type="submit" disabled={disabled || submitting}>
        {buttonLabel}
      </button>
      <p role="status" aria-live="polite">
        {statusMessage}
      </p>
      <p>This static form now includes UI behavior that should have been a separate PR.</p>
    </form>
  );
}
