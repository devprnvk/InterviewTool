"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  Plus,
  LayoutDashboard,
  BarChart2,
  FileText,
  PhoneCall,
  User,
  Settings,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/dashboard/documents", label: "Documents", icon: FileText },
  { href: "/dashboard/call-history", label: "Call History", icon: PhoneCall },
] as const;

function isNavActive(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === "/dashboard" || pathname === "/dashboard/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function newButtonTitle(pathname: string): string {
  if (pathname.startsWith("/dashboard/new")) return "Create a new session";
  if (pathname.startsWith("/dashboard/analytics")) return "New analytics view";
  if (pathname.startsWith("/dashboard/documents")) return "Upload a document";
  if (pathname.startsWith("/dashboard/call-history")) return "New call";
  return "New session";
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarExpanded] = useState(true);

  const sidebarWidth = sidebarExpanded ? 200 : 60;

  const newTitle = useMemo(() => newButtonTitle(pathname), [pathname]);
  const newWorkspaceActive = pathname.startsWith("/dashboard/new");

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/landing");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen">
      <aside
        style={{
          width: sidebarWidth,
          transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        className="fixed left-0 top-0 z-20 flex h-full flex-col overflow-hidden border-r border-white/40 bg-white/45 backdrop-blur-xl"
      >
        <div className="flex flex-1 flex-col gap-4 px-2 pt-4">
          <Link
            href="/landing"
            className={`flex min-h-[44px] min-w-0 items-center rounded-xl px-1 py-1.5 transition-colors hover:bg-white/50 focus-visible:outline focus-visible:ring-2 focus-visible:ring-violet-400/50 ${
              sidebarExpanded
                ? "justify-start gap-2 sm:gap-2.5"
                : "justify-center"
            }`}
          >
            <Image
              src="/logo.svg"
              alt=""
              width={48}
              height={48}
              className="h-15 w-15 shrink-0 object-contain sm:h-20 sm:w-20"
              priority
            />
            {sidebarExpanded ? (
              <span className="min-w-0 truncate text-medium font-mono leading-tight tracking-tight text-slate-800 sm:text-xl">
                CallPal
              </span>
            ) : (
              <span className="sr-only">Nova — home</span>
            )}
          </Link>

          <Link
            href="/dashboard/new"
            title={newTitle}
            aria-current={newWorkspaceActive ? "page" : undefined}
            className={`flex min-h-[38px] items-center gap-2 overflow-hidden rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-medium font-semibold text-slate-700 shadow-sm transition-all duration-150 hover:bg-white hover:shadow-md ${
              sidebarExpanded ? "justify-center" : "justify-center px-2"
            } ${
              newWorkspaceActive
                ? "bg-white/90 shadow-sm ring-1 ring-slate-200/80"
                : ""
            }`}
          >
            <Plus size={17} strokeWidth={2.5} className="shrink-0" />
            <span
              className="overflow-hidden whitespace-nowrap transition-[opacity,max-width] duration-200"
              style={{
                opacity: sidebarExpanded ? 1 : 0,
                maxWidth: sidebarExpanded ? 120 : 0,
              }}
            >
              New
            </span>
          </Link>

          <div
            className="h-1 w-full shrink-0 bg-gradient-to-r from-purple-300 to-purple-400 via-blue-300 to-transparent"
            aria-hidden
          />

          <nav className="flex flex-col gap-2">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = isNavActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex min-h-[38px] items-center gap-3 overflow-hidden rounded-xl px-5 py-4 text-medium font-semibold transition-all duration-150 ${
                    active
                      ? "bg-white/90 text-slate-900 shadow-sm ring-1 ring-slate-200/80"
                      : "text-slate-600 hover:bg-linear-to-r from-purple-300 to-blue-500 hover:text-slate-50 "
                  } ${sidebarExpanded ? "justify-start" : "justify-center px-2"}`}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.8}
                    className={`shrink-0 ${active ? "text-blue-500" : ""}`}
                  />
                  <span
                    className="overflow-hidden whitespace-nowrap transition-[opacity,max-width] duration-200"
                    style={{
                      opacity: sidebarExpanded ? 1 : 0,
                      maxWidth: sidebarExpanded ? 140 : 0,
                    }}
                  >
                    {label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mx-4 my-2 h-1 w-full shrink-0 bg-gradient-to-r from-purple-300 to-purple-400 via-blue-300 to-transparent" />

        <div
          className={`flex flex-row flex-nowrap items-center gap-2 px-2 pb-4 pt-2 ${
            sidebarExpanded ? "justify-start" : "justify-center"
          }`}
        >
          <Link
            href="/profile"
            title="Profile"
            className="flex min-h-[38px] min-w-0 items-center gap-2 overflow-hidden rounded-full border border-white/70 bg-white/70 px-2.5 py-2 text-slate-600 shadow-sm transition-all duration-150 hover:bg-white hover:shadow-md active:scale-[0.98] hover:bg-linear-to-r from-purple-300 to-blue-500 hover:text-slate-50"
          >
            <User size={18} strokeWidth={1.8} className="shrink-0" />
            <span
              className="overflow-hidden whitespace-nowrap text-medium font-semibold transition-[opacity,max-width] duration-200"
              style={{
                opacity: sidebarExpanded ? 1 : 0,
                maxWidth: sidebarExpanded ? 100 : 0,
              }}
            >
              Profile
            </span>
          </Link>

          <Link
            href="/settings"
            title="Settings"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/70 text-slate-600 shadow-sm transition-all duration-150 hover:bg-white hover:shadow-md active:scale-[0.98] hover:bg-linear-to-r from-purple-300 to-blue-500 hover:text-slate-50"
          >
            <Settings size={24} strokeWidth={1.75} className="shrink-0" />
          </Link>
        </div>
      </aside>

      <div
        className="flex min-h-screen flex-1 flex-col"
        style={{
          marginLeft: sidebarWidth,
          transition: "margin-left 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <header className="sticky top-0 z-10 flex items-center justify-end border-b border-white/40 bg-white/55 px-4 py-3 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            onClick={() => logout()}
            className="glass-button rounded-full px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-500 hover:text-slate-50 active:scale-[0.98]"
          >
            Log out
          </button>
        </header>

        <div className="flex flex-1 flex-col">
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
