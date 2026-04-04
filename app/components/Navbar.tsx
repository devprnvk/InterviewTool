"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

const links = [
  { href: "/pricing", label: "Pricing" },
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data: { user: u } }) => {
      setUser(u ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        className="glass-panel mx-auto flex max-w-5xl items-center justify-between gap-3 px-3 py-2.5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-5"
        aria-label="Main"
      >
        <Link
          href="/landing"
          className="flex shrink-0 items-center gap-2 justify-self-start text-sm font-bold tracking-tight text-slate-900 sm:text-base"
        >
          <Image
            src="/logo.svg"
            alt="Nova"
            width={120}
            height={120}
            className="h-14 w-14 sm:h-16 sm:w-16"
          />
          Nova
        </Link>

        <div className="hidden items-center justify-center gap-1 md:flex">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-white/70 text-slate-900 shadow-sm"
                    : "text-slate-600 hover:bg-white/50 hover:text-slate-900"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2">
          {user ? (
            <Link
              href="/dashboard"
              className="glass-button hidden px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-white/75 sm:inline-flex"
            >
              Go to App
            </Link>
          ) : (
            <Link
              href="/login"
              className="glass-button hidden px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-white/75 sm:inline-flex"
            >
              Log in
            </Link>
          )}
          <button
            type="button"
            className="glass-button inline-flex items-center justify-center rounded-full p-2.5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-slate-800"
            >
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="glass-panel mx-auto mt-2 flex max-w-5xl flex-col gap-1 p-2 md:hidden"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-xl px-4 py-3 text-base font-semibold text-slate-800 hover:bg-white/60"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          {user ? (
            <Link
              href="/dashboard"
              className="glass-button mt-1 block rounded-2xl px-4 py-3 text-center text-base font-semibold text-slate-800"
              onClick={() => setOpen(false)}
            >
              Go to App
            </Link>
          ) : (
            <Link
              href="/login"
              className="glass-button mt-1 block rounded-2xl px-4 py-3 text-center text-base font-semibold text-slate-800"
              onClick={() => setOpen(false)}
            >
              Log in
            </Link>
          )}
        </div>
      ) : null}
    </header>
  );
}
