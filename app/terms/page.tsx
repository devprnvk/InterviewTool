import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Terms of service</h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Placeholder page. Replace this with your full terms of service.
      </p>
      <p className="mt-8">
        <Link
          href="/settings"
          className="text-sm font-semibold text-violet-700 underline decoration-violet-300"
        >
          ← Back to settings
        </Link>
      </p>
    </main>
  );
}
