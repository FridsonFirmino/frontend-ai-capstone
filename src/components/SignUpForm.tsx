"use client";

import FormField from "@/components/ui/FormField";
import PasswordField from "@/components/ui/PasswordField";
import SocialButton from "@/components/ui/SocialButton";
import { signUpSchema, type SignUpFormData } from "@/lib/sign-up.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

function SuccessState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center gap-6 py-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="flex size-20 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
        <svg
          className="size-10 text-emerald-600 dark:text-emerald-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"
          />
        </svg>
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Account created!
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Welcome aboard. Check your inbox to verify your email address.
        </p>
      </div>
    </div>
  );
}

// Simulates an async API call; replace with real endpoint when ready.
async function submitSignUp(data: SignUpFormData): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  console.info("Sign-up submitted", { email: data.email });
}

export default function SignUpForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: SignUpFormData) => {
    try {
      setSubmitError(null);
      await submitSignUp(data);
      reset();
      setIsSuccess(true);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    }
  };

  if (isSuccess) {
    return <SuccessState />;
  }

  return (
    <div className="w-full space-y-6">
      {/* Social sign-in */}
      <div
        className="space-y-3"
        role="group"
        aria-label="Sign up with a provider"
      >
        <SocialButton provider="google" />
        <SocialButton provider="github" />
      </div>

      {/* Divider */}
      <div className="relative flex items-center gap-3" aria-hidden="true">
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          or continue with email
        </span>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
      </div>

      {/* Error banner */}
      {submitError && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
        >
          <svg
            aria-hidden="true"
            className="size-4 shrink-0"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
              clipRule="evenodd"
            />
          </svg>
          <span>{submitError}</span>
        </div>
      )}

      {/* Email form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Sign up with email"
        className="space-y-5"
      >
        <FormField
          {...register("fullName")}
          id="fullName"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Jane Doe"
          required
          error={errors.fullName?.message}
        />

        <FormField
          {...register("email")}
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="jane@example.com"
          required
          error={errors.email?.message}
        />

        <PasswordField
          {...register("password")}
          id="password"
          label="Password"
          autoComplete="new-password"
          placeholder="Min. 8 characters"
          required
          error={errors.password?.message}
        />

        <PasswordField
          {...register("confirmPassword")}
          id="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          required
          error={errors.confirmPassword?.message}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
          className={[
            "relative w-full rounded-xl px-4 py-3.5 text-sm font-semibold text-white",
            "bg-gradient-to-r from-violet-600 to-indigo-600",
            "transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2",
            "hover:from-violet-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-violet-500/25",
            "active:scale-[0.98]",
            isSubmitting ? "cursor-not-allowed opacity-70" : "cursor-pointer",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="size-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Creating account…
            </span>
          ) : (
            "Create account"
          )}
        </button>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          By creating an account you agree to our{" "}
          <a
            href="/terms"
            className="font-medium text-violet-600 hover:underline dark:text-violet-400"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="/privacy"
            className="font-medium text-violet-600 hover:underline dark:text-violet-400"
          >
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </div>
  );
}
