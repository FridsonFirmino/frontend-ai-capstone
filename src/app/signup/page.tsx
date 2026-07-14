"use client";

import React, { useState, useActionState } from "react";
import { signupAction, SignupState } from "./actions";
import Link from "next/link";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form field states for real-time validation / password strength
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Track which fields have been edited since the last form submission
  const [clearedFields, setClearedFields] = useState<Record<string, boolean>>({});

  // Real-time touched states
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
    agreeTerms: false,
  });

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // Password strength calculation on-the-fly during render
  const getPasswordStrength = (pass: string) => {
    const checks = {
      length: pass.length >= 8,
      number: /[0-9]/.test(pass),
      special: /[^A-Za-z0-9]/.test(pass),
      mixedCase: /[a-z]/.test(pass) && /[A-Z]/.test(pass),
    };

    let score = 0;
    if (pass.length > 0) {
      if (checks.length) score += 1;
      if (checks.number) score += 1;
      if (checks.special) score += 1;
      if (checks.mixedCase) score += 1;
    }

    let label = "Too weak";
    let color = "bg-red-500";
    if (score === 2) {
      label = "Weak";
      color = "bg-orange-500";
    } else if (score === 3) {
      label = "Good";
      color = "bg-amber-500";
    } else if (score === 4) {
      label = "Strong";
      color = "bg-emerald-500";
    }

    return { score, label, color, checks };
  };

  const passwordStrength = getPasswordStrength(password);

  // Form Action State
  const initialState: SignupState = {
    success: false,
    errors: {},
    values: {},
  };

  const [state, formAction, isPending] = useActionState(signupAction, initialState);


  // Social log-in simulated click
  const [socialLoading, setSocialLoading] = useState<string | null>(null);
  const handleSocialSignup = (provider: string) => {
    setSocialLoading(provider);
    setTimeout(() => {
      setSocialLoading(null);
      alert(`${provider} signup simulated successfully!`);
    }, 1500);
  };

  // Local client validation helper
  const clientErrors = {
    name: touched.name && !name ? "Name is required" : touched.name && name.length < 2 ? "Name must be at least 2 characters" : "",
    email: touched.email && !email ? "Email is required" : touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address" : "",
    password: touched.password && !password ? "Password is required" : touched.password && password.length < 8 ? "Password must be at least 8 characters" : "",
    confirmPassword: touched.confirmPassword && !confirmPassword ? "Please confirm your password" : touched.confirmPassword && password !== confirmPassword ? "Passwords do not match" : "",
    agreeTerms: touched.agreeTerms && !agreeTerms ? "You must agree to the Terms" : "",
  };

  // Display errors (combining client errors and server errors if not cleared)
  const displayErrors = {
    name: clientErrors.name || (!clearedFields.name && state?.errors?.name?.[0]) || "",
    email: clientErrors.email || (!clearedFields.email && state?.errors?.email?.[0]) || "",
    password: clientErrors.password || (!clearedFields.password && state?.errors?.password?.[0]) || "",
    confirmPassword: clientErrors.confirmPassword || (!clearedFields.confirmPassword && state?.errors?.confirmPassword?.[0]) || "",
    agreeTerms: clientErrors.agreeTerms || (!clearedFields.agreeTerms && state?.errors?.agreeTerms?.[0]) || "",
  };

  const handleFieldChange = (field: string, valueSetter: () => void) => {
    valueSetter();
    setClearedFields((prev) => ({ ...prev, [field]: true }));
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans transition-colors duration-300">
      {/* SUCCESS OVERLAY */}
      {state?.success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 animate-scale-up">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50">
              <svg
                className="h-8 w-8 text-emerald-600 dark:text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Welcome aboard!
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400">
              Hi, <span className="font-semibold text-zinc-900 dark:text-white">{state.values?.name}</span>. Your account has been successfully created with email <span className="font-medium text-zinc-900 dark:text-white">{state.values?.email}</span>.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={() => {
                  window.location.href = "/";
                }}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 active:scale-[0.98]"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  window.location.reload();
                }}
                className="w-full rounded-xl border border-zinc-300 bg-transparent px-4 py-3 text-sm font-semibold text-zinc-700 transition-all hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Create another account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEFT SPLIT: Visual Brand Pane (Desktop) */}
      <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-tr from-indigo-950 via-purple-900 to-zinc-950 lg:flex lg:flex-col lg:justify-between lg:p-16">
        {/* Glow ambient blobs */}
        <div className="absolute top-1/4 -left-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-1/4 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[100px] pointer-events-none" />

        {/* Top brand header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-md">
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Antigravity</span>
        </div>

        {/* Feature Highlights */}
        <div className="relative z-10 my-auto max-w-md space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-purple-200 backdrop-blur-md">
              New release v2.4
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-white xl:text-5xl leading-tight">
              Build and scale with zero friction.
            </h1>
            <p className="text-lg text-zinc-300">
              Access the most powerful cloud execution engine. Create an account to deploy your first pipeline in seconds.
            </p>
          </div>

          <div className="space-y-4">
            {/* Benefit 1 */}
            <div className="group flex items-start gap-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-emerald-400 backdrop-blur-sm transition-all group-hover:bg-emerald-500/20">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Lightning Fast Speeds</h4>
                <p className="text-sm text-zinc-400">Deploy serverless code with cold-starts under 20ms.</p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="group flex items-start gap-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-emerald-400 backdrop-blur-sm transition-all group-hover:bg-emerald-500/20">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Global Edge Networks</h4>
                <p className="text-sm text-zinc-400">Smart routing delivers static files closer to users automatically.</p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="group flex items-start gap-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-emerald-400 backdrop-blur-sm transition-all group-hover:bg-emerald-500/20">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Advanced Compliance & Security</h4>
                <p className="text-sm text-zinc-400">SSO, strict multi-factor authentication, and end-to-end data encryption.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Testimonial */}
        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md max-w-md">
          <p className="text-sm leading-relaxed text-zinc-300">
            &ldquo;The platform has completely transformed how our team develops. The user interface is gorgeous, lightning-fast, and the deployment speed is unmatched.&rdquo;
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 text-sm font-bold text-white shadow-inner">
              SR
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Sarah Reynolds</p>
              <p className="text-xs text-zinc-400">VP of Engineering at CloudSync</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SPLIT: SignUp Form Container */}
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 md:px-20 lg:w-1/2 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-md">
          {/* Logo on mobile only */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">Antigravity</span>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Already have an account?{" "}
              <Link
                href="/"
                className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Server Global Error Alert */}
          {state?.success === false && state.errors?.global && (
            <div className="mb-6 flex gap-3 rounded-xl bg-red-50 p-4 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30">
              <svg
                className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <div>
                <h4 className="text-sm font-semibold text-red-800 dark:text-red-300">Registration failed</h4>
                <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">{state.errors.global}</p>
              </div>
            </div>
          )}

          {/* Social Registrations */}
          <div className="grid grid-cols-2 gap-4">
            {/* Google */}
            <button
              type="button"
              disabled={isPending || socialLoading !== null}
              onClick={() => handleSocialSignup("Google")}
              className="flex items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850 active:scale-[0.98] disabled:opacity-50"
            >
              {socialLoading === "Google" ? (
                <svg className="h-4 w-4 animate-spin text-zinc-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.137 4.2-3.414 0-6.19-2.776-6.19-6.19s2.776-6.19 6.19-6.19c1.55 0 2.96.574 4.05 1.517l3.056-3.057C17.272 1.94 14.945 1 12.24 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.48 0 10.793-4.556 10.793-10.982 0-.74-.066-1.3-.2-1.813H12.24Z"
                  />
                </svg>
              )}
              Google
            </button>

            {/* GitHub */}
            <button
              type="button"
              disabled={isPending || socialLoading !== null}
              onClick={() => handleSocialSignup("GitHub")}
              className="flex items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850 active:scale-[0.98] disabled:opacity-50"
            >
              {socialLoading === "GitHub" ? (
                <svg className="h-4 w-4 animate-spin text-zinc-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="h-4 w-4 fill-current text-zinc-900 dark:text-white" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              )}
              GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs font-semibold uppercase">
              <span className="bg-zinc-50 px-3 text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
                Or sign up with email
              </span>
            </div>
          </div>

          {/* Actual Sign-up Form */}
          <form action={formAction} className="space-y-5">
            {/* Input Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                Full Name
              </label>
              <div className="mt-1">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => handleFieldChange("name", () => setName(e.target.value))}
                  onBlur={() => handleBlur("name")}
                  disabled={isPending}
                  className={`block w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:bg-zinc-900 dark:text-white dark:border-zinc-800 dark:focus:border-indigo-500 ${
                    displayErrors.name
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-200 focus:border-indigo-600"
                  }`}
                />
              </div>
              {displayErrors.name && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {displayErrors.name}
                </p>
              )}
            </div>

            {/* Input Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                Email Address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => handleFieldChange("email", () => setEmail(e.target.value))}
                  onBlur={() => handleBlur("email")}
                  disabled={isPending}
                  className={`block w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:bg-zinc-900 dark:text-white dark:border-zinc-800 dark:focus:border-indigo-500 ${
                    displayErrors.email
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-200 focus:border-indigo-600"
                  }`}
                />
              </div>
              {displayErrors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {displayErrors.email}
                </p>
              )}
            </div>

            {/* Input Password */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                  Password
                </label>
              </div>
              <div className="relative mt-1">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => handleFieldChange("password", () => setPassword(e.target.value))}
                  onBlur={() => handleBlur("password")}
                  disabled={isPending}
                  className={`block w-full rounded-xl border pr-12 pl-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:bg-zinc-900 dark:text-white dark:border-zinc-800 dark:focus:border-indigo-500 ${
                    displayErrors.password
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-200 focus:border-indigo-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  {showPassword ? (
                    // EyeOff icon
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    // Eye icon
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Password Strength Meter */}
              {password.length > 0 && (
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-500 dark:text-zinc-400">Password Strength</span>
                    <span className={`font-semibold dark:opacity-90 ${
                      passwordStrength.score <= 1 ? "text-red-500" :
                      passwordStrength.score === 2 ? "text-orange-500" :
                      passwordStrength.score === 3 ? "text-amber-500" : "text-emerald-500"
                    }`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  {/* Strength Bar */}
                  <div className="grid grid-cols-4 gap-1.5 h-1 rounded-full bg-zinc-200 dark:bg-zinc-800">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-full rounded-full transition-all duration-300 ${
                          passwordStrength.score >= i ? passwordStrength.color : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                  {/* Validation bullets checklist */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <span className={passwordStrength.checks.length ? "text-emerald-500" : "text-zinc-300 dark:text-zinc-700"}>●</span>
                      <span>Min 8 characters</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={passwordStrength.checks.number ? "text-emerald-500" : "text-zinc-300 dark:text-zinc-700"}>●</span>
                      <span>At least 1 number</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={passwordStrength.checks.special ? "text-emerald-500" : "text-zinc-300 dark:text-zinc-700"}>●</span>
                      <span>At least 1 special char</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={passwordStrength.checks.mixedCase ? "text-emerald-500" : "text-zinc-300 dark:text-zinc-700"}>●</span>
                      <span>Mixed case letters</span>
                    </div>
                  </div>
                </div>
              )}

              {displayErrors.password && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {displayErrors.password}
                </p>
              )}
            </div>

            {/* Input Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                Confirm Password
              </label>
              <div className="relative mt-1">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => handleFieldChange("confirmPassword", () => setConfirmPassword(e.target.value))}
                  onBlur={() => handleBlur("confirmPassword")}
                  disabled={isPending}
                  className={`block w-full rounded-xl border pr-12 pl-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 dark:bg-zinc-900 dark:text-white dark:border-zinc-800 dark:focus:border-indigo-500 ${
                    displayErrors.confirmPassword
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-200 focus:border-indigo-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  {showConfirmPassword ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {displayErrors.confirmPassword && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {displayErrors.confirmPassword}
                </p>
              )}
            </div>

            {/* Checkbox agree terms */}
            <div className="flex items-start">
              <div className="flex h-5 items-center">
                <input
                  id="agreeTerms"
                  name="agreeTerms"
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => handleFieldChange("agreeTerms", () => setAgreeTerms(e.target.checked))}
                  onBlur={() => handleBlur("agreeTerms")}
                  disabled={isPending}
                  className="h-4.5 w-4.5 rounded-sm border-zinc-300 text-indigo-600 focus:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="agreeTerms" className="font-medium text-zinc-700 dark:text-zinc-300">
                  I agree to the{" "}
                  <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
                    Privacy Policy
                  </a>
                </label>
                {displayErrors.agreeTerms && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {displayErrors.agreeTerms}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="relative flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:from-indigo-500 hover:to-purple-500 active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none"
              >
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
