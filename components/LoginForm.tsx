type LoginFormProps = {
  title?: string;
  disabled?: boolean;
};

export function LoginForm({
  title = "Sign in",
  disabled = false,
}: LoginFormProps) {
  return (
    <form aria-label="login form">
      <h2>{title}</h2>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="teacher@example.com"
        disabled={disabled}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        placeholder="branching-101"
        disabled={disabled}
      />
      <button type="submit" disabled={disabled}>
        Continue
      </button>
      <p>This is a static demo component. No runtime is required.</p>
    </form>
  );
}
