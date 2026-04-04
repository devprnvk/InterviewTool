"use client";

import { useState } from "react";

/** Mock document options until wired to Supabase */
const MOCK_DOCUMENTS = [
  { id: "none", label: "No document" },
  { id: "mock-resume", label: "Resume.pdf (example)" },
  { id: "mock-jd", label: "Job description.docx (example)" },
] as const;

const CALL_LENGTHS = ["15 min", "30 min", "45 min", "60 min"] as const;
const DIFFICULTIES = ["Easy", "Medium", "Hard", "Expert"] as const;

export function NewWorkspace() {
  const [goals, setGoals] = useState("");
  const [documentId, setDocumentId] = useState<string>(MOCK_DOCUMENTS[0].id);
  const [length, setLength] = useState<(typeof CALL_LENGTHS)[number]>("30 min");
  const [difficulty, setDifficulty] =
    useState<(typeof DIFFICULTIES)[number]>("Medium");

  function handleGo(e: React.FormEvent) {
    e.preventDefault();
    // Backend session start — not implemented yet
  }

  return (
    <form
      onSubmit={handleGo}
      className="flex min-h-[calc(100vh-8rem)] flex-col px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          New Call
        </h1>
        <div
          className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-slate-300/55 to-transparent"
          aria-hidden
        />

        <div className="mt-8 grid flex-1 grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="flex min-h-[280px] flex-col rounded-2xl border border-white/70 bg-white/50 p-5 shadow-sm backdrop-blur-md lg:min-h-[360px]">
            <label
              htmlFor="goals"
              className="text-sm font-bold text-slate-800"
            >
              Goals &amp; context
            </label>
            <p className="mt-1 text-sm text-slate-600">
              Describe what you want to practice, or paste a job description you
              are interviewing for.
            </p>
            <textarea
              id="goals"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="e.g. I want to sharpen STAR stories for leadership questions…"
              rows={12}
              className="mt-4 min-h-[200px] flex-1 resize-y rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-inner placeholder:text-slate-400 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
            />
          </div>

          <div className="flex min-h-[280px] flex-col rounded-2xl border border-white/70 bg-white/50 p-5 shadow-sm backdrop-blur-md lg:min-h-[360px]">
            <label
              htmlFor="document"
              className="text-sm font-bold text-slate-800"
            >
              Attach a document
            </label>
            <p className="mt-1 text-sm text-slate-600">
              Optional — choose from documents you&apos;ve uploaded (connected to
              your library later).
            </p>
            <select
              id="document"
              value={documentId}
              onChange={(e) => setDocumentId(e.target.value)}
              className="mt-4 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
            >
              {MOCK_DOCUMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
            <div className="mt-6 flex flex-1 flex-col justify-center rounded-xl border border-dashed border-slate-300/80 bg-slate-50/50 p-6 text-center text-sm text-slate-500">
              Preview or document details will appear here once the backend is
              connected.
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            <div>
              <label
                htmlFor="call-length"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Call length
              </label>
              <select
                id="call-length"
                value={length}
                onChange={(e) =>
                  setLength(e.target.value as (typeof CALL_LENGTHS)[number])
                }
                className="mt-1.5 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
              >
                {CALL_LENGTHS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="difficulty"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Agent difficulty
              </label>
              <select
                id="difficulty"
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as (typeof DIFFICULTIES)[number])
                }
                className="mt-1.5 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-sm focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30"
              >
                {DIFFICULTIES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="rounded-full bg-emerald-600 px-10 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-emerald-700 focus-visible:outline focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:self-end"
          >
            GO
          </button>
        </div>
      </div>
    </form>
  );
}
