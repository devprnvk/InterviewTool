import Link from "next/link";
import { Check, X } from "lucide-react";
import { Navbar } from "../components/Navbar";

type FeatureLine = { text: string; included: boolean };

const tiers: {
  name: string;
  price: string;
  priceDetail?: string;
  highlight?: boolean;
  cta: string;
  ctaHref: string;
  features: FeatureLine[];
}[] = [
  {
    name: "Free",
    price: "$0",
    priceDetail: "Limited",
    cta: "Get started",
    ctaHref: "/login",
    features: [
      { text: "1 roleplay call", included: true },
      { text: "1 agent archetype", included: true },
      { text: "Limited transcription", included: true },
      { text: "Kanban board", included: false },
      { text: "Download call", included: false },
      { text: "Max 5 document uploads", included: true },
      { text: "Interview max limit 5 min", included: true },
    ],
  },
  {
    name: "Plus",
    price: "$39.99",
    priceDetail: "/mo",
    highlight: true,
    cta: "Start free trial",
    ctaHref: "/login",
    features: [
      { text: "10 roleplay calls", included: true },
      { text: "5 agent archetypes", included: true },
      { text: "Full transcription", included: true },
      { text: "Unlimited call download", included: true },
      { text: "Kanban board", included: true },
      { text: "20 document uploads", included: true },
      { text: "Interview max limit 10 min", included: true },
      {
        text: "Blog tips from top FAANG / Sales / Conversation experts",
        included: true,
      },
    ],
  },
  {
    name: "Elite",
    price: "$69.99",
    priceDetail: "/mo",
    cta: "Start free trial",
    ctaHref: "/login",
    features: [
      { text: "25 roleplay calls", included: true },
      { text: "5 agent archetypes", included: true },
      { text: "Full transcription", included: true },
      { text: "Unlimited call downloads", included: true },
      { text: "AI Call Scoring", included: true },
      { text: "Kanban board", included: true },
      { text: "Unlimited document upload", included: true },
      { text: "Interview max limit 30 min", included: true },
      { text: "Advanced analytics", included: true },
      {
        text: "Blog tips from top FAANG / Sales / Conversation experts",
        included: true,
      },
      { text: "Priority customer support", included: true },
    ],
  },
];

const pricingFaq = [
  {
    q: "How fast is onboarding?",
    a: "Most people finish setup in a few minutes: create an account, pick your focus, and you can start your first roleplay or interview prep session right away. No lengthy forms—just enough to personalize your experience.",
  },
  {
    q: "How good are the AI’s answers and feedback?",
    a: "Nova is built for realistic practice: responses follow strong conversation and interview patterns, and feedback highlights clarity, structure, and impact. Quality improves as you add context (role, company, documents). Start with a free trial to judge fit for your goals.",
  },
];

function FeatureIcon({
  included,
  isFree,
}: {
  included: boolean;
  isFree: boolean;
}) {
  const Icon = included ? Check : X;

  const colorClass = isFree
    ? "text-white"
    : included
    ? "text-emerald-600"
    : "text-slate-400";

  return (
    <Icon
      className={`mt-0.5 h-4 w-4 shrink-0 ${colorClass}`}
      strokeWidth={2.5}
      aria-hidden
    />
  );
}

export default function PricingPage() {
  
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
        <header className="text-center">
          <h1 className="text-5xl font-light tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
            Pricing
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-slate-600">
            Choose a plan that matches your prep intensity. Upgrade or switch
            anytime.
          </p>
        </header>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:items-stretch">
          {tiers.map((tier) => (
            <section
              key={tier.name}
              className={`glass-panel flex flex-col p-6 sm:p-8 ${
                tier.highlight
                  ? "ring-4 ring-violet-400/50 md:-translate-y-1 md:shadow-lg"
                  : ""
              } ${
                tier.name === "Free" ? "bg-linear-to-tl from-purple-300 to-blue-500" : ""
              }`}
            >
              <div className="border-b border-white/50 pb-6">
                <h2 className={`text-lg font-bold ${ 
                  tier.name === "Free" ? "text-gray-50" : "text-slate-900"
                }`}>{tier.name}</h2>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className={`text-3xl font-semibold tracking-tight ${ tier.name === "Free" ? "text-gray-50" : "text-slate-900" }`}>
                    {tier.price}
                  </span>
        
                  {tier.priceDetail ? (
                    <span className={`text-sm font-medium ${ tier.name === "Free" ? "text-gray-50" : "text-slate-500" }`}>
                      {tier.priceDetail}
                    </span>
                  ) : null}
                </div>
              </div>
              
              <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-slate-700">
                {tier.features.map((f) => (
                  <li key={f.text} className="flex gap-2.5">
                    
                    <FeatureIcon included={f.included} isFree={tier.name === "Free"} />
                    <span
                      className={
                        tier.name === "Free"
                          ? "text-gray-100"
                          : f.included
                          ? "text-slate-800"
                          : "text-slate-500"
                      }
                    >
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={tier.ctaHref}
                className={
                  tier.highlight
                    ? "glass-button-primary mt-8 block rounded-full py-3.5 text-center text-base font-semibold text-gray-50 hover:bg-slate-600"
                    : tier.name === "Free"
                    ? "glass-button bg-white mt-8 block rounded-full py-3.5 text-center text-base font-semibold text-linear-to-r from-purple-300 to-blue-500 hover:brightness-90"
                    : "glass-button-primary mt-8 block rounded-full py-3.5 text-center text-base font-semibold text-gray-50 hover:bg-slate-600"
                    
                }
              >
                {tier.cta}
              </Link>
            </section>
          ))}
        </div>

        <section className="glass-panel mx-auto mt-20 max-w-3xl p-6 sm:p-10">
          <h2 className="text-center text-2xl font-bold text-slate-900">
            FAQ
          </h2>
          <ul className="mt-8 space-y-4">
            {pricingFaq.map(({ q, a }) => (
              <li
                key={q}
                className="rounded-2xl border border-white/60 bg-white/30 px-4 py-4 backdrop-blur-sm"
              >
                <p className="font-semibold text-slate-900">{q}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {a}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <Link
              href="/login"
              className="glass-button-primary inline-flex min-w-[200px] items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold text-slate-50 hover:bg-slate-500"
            >
              Free Trial
            </Link>
          </div>
        </section>

        <p className="mt-12 text-center">
          <Link
            href="/landing"
            className="text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 hover:border-2 p-2 rounded-full hover:brightness-50 "
          >
            Back to home
          </Link>
        </p>
      </main>
    </>
  );
}
