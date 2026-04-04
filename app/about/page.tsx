import Link from "next/link";
import { Navbar } from "../components/Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="glass-panel p-8 text-center">
          <h1 className="text-5xl font-light tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
            About
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center leading-relaxed text-slate-600">
            Nova Roleplay &amp; Interview Prep exists to make practice feel less
            awkward and more useful—so you can show up clear, calm, and
            credible.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm text-slate-500">
            This page is a placeholder while the product narrative is finalized.
          </p>
          <p className="mt-10 text-center">
            <Link
              href="/landing"
              className="glass-button-primary inline-block rounded-full px-6 py-3 font-semibold text-slate-50 hover:bg-slate-600"
            >
              Back to home
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
