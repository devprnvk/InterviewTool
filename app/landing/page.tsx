import Link from "next/link";
import { FadeIn } from "../components/FadeIn";
import { Navbar } from "../components/Navbar";
import Image from "next/image";

function StarRow() {
  return (
    <div className="flex items-center gap-0.5" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          className="h-4 w-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <svg
        className="h-4 w-4 text-amber-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden
      >
        <defs>
          <linearGradient id="half-star">
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="transparent" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          fill="url(#half-star)"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        />
      </svg>
    </div>
  );
}

const faqItems = [
  {
    q: "What is Nova?",
    a: "Nova is a roleplay and interview prep tool that helps you practice realistic scenarios and get feedback so you walk in confident.",
  },
  {
    q: "How does the free trial work?",
    a: "You can start with a free trial to explore core flows. No credit card is required to begin.",
  },
  {
    q: "Can my team use Nova?",
    a: "Yes. We offer plans for individuals and teams; contact us for volume pricing and onboarding.",
  },
  {
    q: "Is my data private?",
    a: "We take privacy seriously. Sessions are handled with industry-standard security practices.",
  },
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100vh-5rem)] flex-col px-4 pb-20 pt-6 sm:px-6">
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <Image
              src="/logo.svg"
              alt="Casper"
              width={200}
              height={200}
              priority
              className="hero-ghost relative ml-1 mt-5 sm:mt-10"
            />
          <h1 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Nova{" "}
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              Roleplay &amp; Interview Prep
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
            Run realistic mock interviews and roleplays, sharpen your answers,
            and show up prepared—whether you&apos;re targeting your next role or
            leading a tough conversation.
          </p>
          
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <Link
              href="/login"
              className="glass-button-primary inline-flex min-h-[48px] min-w-[200px] items-center justify-center px-6 py-3 text-lg font-semibold text-slate-50 hover:shadow-lg active:scale-[0.98] hover:bg-slate-500 "
            >
              Free Trial
            </Link>
          </div>
              

          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <StarRow />
              <span className="text-sm font-bold text-slate-800">4.5</span>
              <span className="text-sm text-slate-500">out of 5</span>
            </div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Loved by early users
            </p>
            <ul className="flex flex-wrap justify-center gap-2 text-sm text-slate-700">
              {["Maya Chen", "Devon Ellis", "Priya Shah"].map((name) => (
                <li key={name}>
                  <span className="glass-button inline-block rounded-full px-3 py-1.5 font-medium">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mx-auto mt-20 w-full max-w-3xl space-y-10">
          <FadeIn>
            <section className="glass-panel p-6 sm:p-8">
              <h2 className="text-center text-xl font-bold text-slate-900 sm:text-2xl">
                Practice that feels real
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-center text-slate-600">
                Step through tailored scenarios, get structured feedback, and
                iterate until your answers feel natural—not memorized.
              </p>
            </section>
          </FadeIn>

          <FadeIn delayMs={80}>
            <section className="glass-panel p-6 sm:p-8">
              <h2 className="text-center text-xl font-bold text-slate-900 sm:text-2xl">
                Built for outcomes
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-center text-slate-600">
                From behavioral questions to role-specific drills, Nova helps
                you connect stories to the job description—so hiring managers
                remember you.
              </p>
            </section>
          </FadeIn>

          <FadeIn delayMs={160}>
            <section className="glass-panel p-6 sm:p-8">
              <h2 className="text-center text-xl font-bold text-slate-900 sm:text-2xl">
                Ready when you are
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-center text-slate-600">
                Short sessions fit into your week. Pick up where you left off
                and track progress over time.
              </p>
            </section>
          </FadeIn>
        </div>

        <FadeIn className="mx-auto mt-20 w-full max-w-3xl">
          <section className="glass-panel overflow-hidden p-6 sm:p-8">
            <h2 className="text-center text-2xl font-bold text-slate-900">
              FAQ
            </h2>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-slate-600">
              Quick answers about Nova. Reach out if you need more detail.
            </p>
            <ul className="mt-8 space-y-3">
              {faqItems.map(({ q, a }) => (
                <li key={q}>
                  <details className="group glass-button cursor-pointer rounded-2xl px-4 py-3 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex list-none items-center justify-between gap-3 text-left font-semibold text-slate-900">
                      {q}
                      <span className="text-slate-400 transition group-open:rotate-180">
                        ▼
                      </span>
                    </summary>
                    <p className="mt-3 border-t border-white/40 pt-3 text-sm leading-relaxed text-slate-600">
                      {a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>
      </main>
    </>
  );
}
