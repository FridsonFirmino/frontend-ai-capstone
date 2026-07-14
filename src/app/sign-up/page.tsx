import SignUpForm from "@/components/SignUpForm";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up — Frontend AI Capstone",
  description:
    "Create a free account to get started. Sign up with email or continue with Google or GitHub.",
  openGraph: {
    title: "Sign Up — Frontend AI Capstone",
    description: "Create a free account to get started.",
    type: "website",
  },
};

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen">
      {/* Decorative left panel — visible on lg+ screens */}
      <aside
        className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden"
        aria-hidden="true"
      >
        <div className="signup-panel-bg absolute inset-0" />
        <div className="relative flex flex-col justify-between p-12 text-white">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight">Capstone</span>
          </div>

          {/* Testimonial / Feature quote */}
          <blockquote className="space-y-4">
            <p className="text-2xl font-light leading-relaxed text-white/90">
              &ldquo;Build smarter. Ship faster. Create experiences that
              matter.&rdquo;
            </p>
            <footer className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-white/20 backdrop-blur-sm" />
              <div>
                <p className="text-sm font-semibold">Fridson Firmino</p>
                <p className="text-xs text-white/70">
                  Software Engineer | Frontend
                </p>
              </div>
            </footer>
          </blockquote>

          {/* Feature list */}
          <ul className="space-y-3">
            {[
              "AI-powered development tools",
              "Real-time collaboration",
              "Unlimited project storage",
            ].map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-white/80"
              >
                <svg
                  className="size-4 shrink-0 text-violet-300"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                    clipRule="evenodd"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Form panel */}
      <section className="flex w-full lg:w-1/2 xl:w-2/5 items-center justify-center p-6 sm:p-10 bg-slate-50 dark:bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile brand */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="flex size-9 items-center justify-center rounded-xl bg-violet-600">
              <svg
                className="size-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Capstone
            </span>
          </div>

          {/* Header */}
          <header className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Create an account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-medium text-violet-600 hover:underline dark:text-violet-400"
              >
                Sign in
              </Link>
            </p>
          </header>

          {/* The form itself is a client component */}
          <SignUpForm />
        </div>
      </section>
    </main>
  );
}
