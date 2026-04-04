import Image from "next/image";
import Link from "next/link";

type NovaAppHeaderProps = {
  /** Shown next to “Back to app” */
  title: string;
};

export function NovaAppHeader({ title }: NovaAppHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/40 bg-white/55 px-4 py-4 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-3 rounded-xl py-1 transition-colors hover:bg-white/40 focus-visible:outline focus-visible:ring-2 focus-visible:ring-violet-400/50"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={48}
            height={48}
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <div className="min-w-0 text-left">
            <p className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Nova
            </p>
            <p className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-xs font-semibold text-transparent sm:text-sm">
              Roleplay &amp; Interview Prep
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">{title}</span>
          <Link
            href="/dashboard"
            className="glass-button rounded-full px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-500 hover:text-slate-50"
          >
            Back to app
          </Link>
        </div>
      </div>
    </header>
  );
}
