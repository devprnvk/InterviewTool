import Link from "next/link";
import { Navbar } from "../components/Navbar";

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="glass-panel p-8 text-center">
          <h1 className="text-5xl font-light tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
            Solutions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-slate-600">
            Nova helps individuals and teams rehearse interviews and high-stakes
            conversations with structured scenarios and feedback.
          </p>
          <ul className="mt-8 space-y-3 text-slate-700">
            <li className="glass-button rounded-2xl px-4 py-3 font-medium">
              <strong className="text-slate-900">Candidates</strong> —
              behavioral and technical prep tailored to your target role.
            </li>
            <li className="glass-button rounded-2xl px-4 py-3 font-medium">
              <strong className="text-slate-900">Teams</strong> — consistent
              coaching and shared practice for hiring panels.
            </li>
          </ul>
          <p className="mt-8 text-center">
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
