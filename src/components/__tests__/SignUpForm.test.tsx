import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { render, screen, waitFor, act, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SignUpForm from "../SignUpForm";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

beforeEach(() => {
  // Silence the console.info emitted by the simulated API call
  vi.spyOn(console, "info").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const getPasswordInput = () =>
  document.getElementById("password") as HTMLInputElement;
const getConfirmPasswordInput = () =>
  document.getElementById("confirmPassword") as HTMLInputElement;

/** Fills all fields with real timers (no fake-timer interference). */
const fillValidForm = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
  await user.type(screen.getByLabelText(/email address/i), "jane@example.com");
  await user.type(getPasswordInput(), "Password1");
  await user.type(getConfirmPasswordInput(), "Password1");
};

describe("SignUpForm", () => {
  // ── Rendering ───────────────────────────────────────────────────────────────

  it("renders all form fields and buttons", () => {
    render(<SignUpForm />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(getPasswordInput()).toBeInTheDocument();
    expect(getConfirmPasswordInput()).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create account/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign up with google/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign up with github/i })
    ).toBeInTheDocument();
  });

  // ── Validation ──────────────────────────────────────────────────────────────

  it("shows all required-field errors on empty submit", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);

    await user.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => {
      expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(
        screen.getByText(/password must be at least 8/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/please confirm your password/i)
      ).toBeInTheDocument();
    });
  });

  it("shows a password mismatch error", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);

    await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await user.type(
      screen.getByLabelText(/email address/i),
      "jane@example.com"
    );
    await user.type(getPasswordInput(), "Password1");
    await user.type(getConfirmPasswordInput(), "WrongPass1");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    await waitFor(() => {
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  // ── Password visibility toggle ───────────────────────────────────────────────

  it("toggles password visibility when the show/hide button is clicked", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);

    const passwordInput = getPasswordInput();
    expect(passwordInput).toHaveAttribute("type", "password");

    const [firstShowBtn] = screen.getAllByRole("button", {
      name: /show password/i,
    });
    await user.click(firstShowBtn);

    expect(passwordInput).toHaveAttribute("type", "text");
    expect(
      screen.getAllByRole("button", { name: /hide password/i })[0]
    ).toBeInTheDocument();
  });

  // ── Async submission ─────────────────────────────────────────────────────────

  it("marks submit button aria-disabled while submitting", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);
    await fillValidForm();

    // Click — form enters the async submitting state immediately
    const clickPromise = user.click(
      screen.getByRole("button", { name: /create account/i })
    );

    // The loading button should appear before the simulated delay resolves
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /creating account/i })
      ).toHaveAttribute("aria-disabled", "true");
    });

    // Let the simulated API delay finish (1.5 s)
    await clickPromise;
  }, 10_000);

  it("shows success state after valid submission", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);
    await fillValidForm();

    await user.click(
      screen.getByRole("button", { name: /create account/i })
    );

    // After the simulated 1.5 s delay, success state renders
    await waitFor(
      () => {
        expect(screen.getByText(/account created/i)).toBeInTheDocument();
        expect(screen.getByText(/check your inbox/i)).toBeInTheDocument();
      },
      { timeout: 5_000 }
    );
  }, 10_000);

  // ── Error clearing ───────────────────────────────────────────────────────────

  it("replaces the required email error after a valid email is entered", async () => {
    const user = userEvent.setup();
    render(<SignUpForm />);

    // Trigger the required error by submitting empty
    await user.click(screen.getByRole("button", { name: /create account/i }));
    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    });

    // Enter a valid email — both Zod checks pass, so error is cleared
    const emailInput = screen.getByLabelText(/email address/i);
    await user.type(emailInput, "valid@example.com");
    // Blur triggers onTouched re-validation
    await user.tab();

    // After a fully valid email the error message should be gone
    await waitFor(() => {
      expect(
        screen.queryByText(/email is required/i)
      ).not.toBeInTheDocument();
    });
  });
});
