import Link from "next/link";
import { PhoneCall, Plus, SlidersHorizontal } from "lucide-react";

const MOCK_CALLS = [
  {
    id: "mock-1",
    title: "Senior PM — Behavioral round",
    date: "March 15, 2025",
    patternClass:
      "bg-gradient-to-br from-violet-900 via-indigo-400 to-slate-350",
    accent:
      "bg-[radial-gradient(ellipse_80%_50%_at_20%_40%,rgba(167,139,250,0.35),transparent_50%)]",
  },
  {
    id: "mock-2",
    title: "Enterprise AE — Objection handling",
    date: "March 12, 2025",
    patternClass:
      "bg-gradient-to-tr from-blue-500 via-blue-350 to-pink-250",
    accent:
      "bg-[radial-gradient(ellipse_70%_60%_at_80%_30%,rgba(17, 73, 230, 0.25),transparent_55%)]",
  },
] as const;

const RECOMMENDED_PLACEHOLDERS = 3;

function CallCard({
  title,
  date,
  patternClass,
  accent,
}: {
  title: string;
  date: string;
  patternClass: string;
  accent: string;
}) {
  return (
    <button
      type="button"
      className={`group relative flex min-h-[220px] w-[min(100%,320px)] shrink-0 flex-col overflow-hidden rounded-2xl text-left shadow-md ring-1 ring-black/10 transition hover:scale-[1.02] hover:shadow-lg focus-visible:outline focus-visible:ring-2 focus-visible:ring-violet-400 ${patternClass}`}
    >
      <span
        className={`pointer-events-none absolute inset-0 ${accent}`}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
      <span className="relative z-10 mt-auto flex flex-col justify-end p-5">
        <span className="text-lg font-bold leading-snug text-white drop-shadow-sm">
          {title}
        </span>
        <span className="mt-1.5 text-sm font-medium text-white/85">
          {date}
        </span>
      </span>
    </button>
  );
}

export function CallHistoryWorkspace() {
  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/50 to-blue-500 ring-1 ring-violet-300/40">
              <PhoneCall
                className="h-7 w-7 text-gray-50"
                strokeWidth={1.75}
                aria-hidden
              />
            </span>
            <h1 className="ml-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              CALLS
            </h1>
          </div>
          <button
            type="button"
            className="glass-button inline-flex items-center gap-2 self-start rounded-full px-4 py-2.5 text-sm font-semibold text-slate-800 sm:self-auto"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Sort / filter
          </button>
        </div>

        <div
          className="mt-6 h-px w-full shrink-0 bg-gradient-to-r from-transparent via-slate-300/55 to-transparent"
          aria-hidden
        />

        <section className="mt-8">
          <p className="text-sm text-slate-600">
            Your completed roleplay and interview sessions appear as cards below.
            Start a new call from the + tile.
          </p>

          <div className="mt-6 flex gap-4 overflow-x-auto pb-2 pt-1 [scrollbar-width:thin]">
            <Link
              href="/dashboard/new"
              className="flex min-h-[220px] w-[min(100%,320px)] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-violet-300/80 bg-white/50 text-violet-700 shadow-sm backdrop-blur-sm transition hover:border-violet-500 hover:bg-violet-50/80 focus-visible:outline focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Plus className="h-14 w-14 stroke-[1.5]" aria-hidden />
              <span className="text-sm font-semibold">New call</span>
            </Link>

            {MOCK_CALLS.map((c) => (
              <CallCard key={c.id} {...c} />
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-slate-900">Recommended</h2>
            <p className="text-sm text-slate-500">
              AI-suggested practice calls based on your goals (coming soon).
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: RECOMMENDED_PLACEHOLDERS }).map((_, i) => (
              <div
                key={i}
                className="min-h-[120px] rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-white p-4 shadow-sm ring-1 ring-slate-200/60"
              >
                <div className="h-3 w-2/3 rounded-md bg-slate-200/90" />
                <div className="mt-3 h-3 w-1/2 rounded-md bg-slate-100" />
                <div className="mt-4 h-8 w-full rounded-lg bg-slate-100/80" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
