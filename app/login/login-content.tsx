"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "../components/Navbar";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { resolvePostLoginPath } from "@/lib/auth/post-login";
import { hasCompletedOnboarding } from "@/lib/supabase/onboarding-status";

type AuthMode = "signin" | "signup";

export function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function completeAuthRedirect(supabase: ReturnType<typeof createClient>) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }
    const onboarded = await hasCompletedOnboarding(supabase, user.id);
    const dest = resolvePostLoginPath(searchParams.get("next"), onboarded);
    router.push(dest);
    router.refresh();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    const supabase = createClient();

    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(searchParams.get("next") || "")}`,
          },
        });

        if (signUpError) {
          setError(signUpError.message);
          setLoading(false);
          return;
        }

        if (data.session) {
          await completeAuthRedirect(supabase);
          return;
        }

        setInfo(
          "Check your email to confirm your account before signing in (if confirmation is enabled in Supabase).",
        );
        setLoading(false);
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      await completeAuthRedirect(supabase);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col items-center justify-center px-4 py-16 sm:px-6">
        <div className="glass-panel w-full p-8 sm:p-10">
          <div className="text-center">
            <Link
              href="/landing"
              className="inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <Image
                src="/logo.svg"
                alt="Nova"
                width={250}
                height={250}
                priority
                className="relative mx-auto mt-2 h-30 w-30 sm:h-28 sm:w-28"
              />
            </Link>

            <h1 className="mt-6 text-2xl font-bold text-slate-900">
              {mode === "signin" ? "Log in" : "Create account"}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {mode === "signin"
                ? "Sign in to continue to your account."
                : "Sign up to start onboarding and save your progress."}
            </p>
          </div>

          <div className="mt-6 flex rounded-full bg-white/50 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
                setInfo(null);
              }}
              className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${
                mode === "signin"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:bg-linear-to-r from-purple-300 to-blue-500 hover:text-slate-50"
              }`}
            >
              Sign in
            </button>
            <div className="w-3"></div>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
                setInfo(null);
              }}
              className={`flex-1 rounded-full py-2 px-4text-sm font-semibold transition-colors ${
                mode === "signup"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:bg-linear-to-r from-purple-300 to-blue-500 hover:text-slate-50"
              }`}
            >
              Sign up
            </button>
          </div>

          <form
            className="mt-8 flex flex-col gap-5 text-left"
            onSubmit={handleSubmit}
            autoComplete="on"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-800"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="glass-button w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-semibold text-slate-800"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={
                  mode === "signup" ? "new-password" : "current-password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="••••••••"
                className="glass-button w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
              />
            </div>

            {error ? (
              <p className="text-sm font-medium text-red-600" role="alert">
                {error}
              </p>
            ) : null}
            {info ? (
              <p className="text-sm text-slate-600" role="status">
                {info}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="glass-button-primary mt-2 w-full rounded-full py-3.5 text-base font-semibold text-slate-50 hover:shadow-lg active:scale-[0.99] disabled:opacity-60 hover:bg-slate-500"
            >
              {loading
                ? "Please wait…"
                : mode === "signin"
                  ? "Continue"
                  : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center">
            <Link
              href="/landing"
              className="text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
            >
              Back to home
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
