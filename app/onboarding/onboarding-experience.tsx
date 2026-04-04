"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const AGE_OPTIONS = [
  { value: "", label: "Select age (optional)" },
  { value: "Under 18", label: "Under 18" },
  { value: "18–24", label: "18–24" },
  { value: "25–34", label: "25–34" },
  { value: "35–44", label: "35–44" },
  { value: "45–54", label: "45–54" },
  { value: "55+", label: "55+" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const INDUSTRY_OPTIONS = [
  { value: "", label: "Select industry (optional)" },
  { value: "Technology", label: "Technology" },
  { value: "Finance", label: "Finance" },
  { value: "Healthcare", label: "Healthcare" },
  { value: "Education", label: "Education" },
  { value: "Sales & Marketing", label: "Sales & Marketing" },
  { value: "Operations", label: "Operations" },
  { value: "Consulting", label: "Consulting" },
  { value: "Other", label: "Other" },
];

const INTENT_OPTIONS = [
  { id: "practice_interviews", label: "Practice Interviews" },
  { id: "improve_communication", label: "Improve Communication Skills" },
  { id: "roleplay_scenarios", label: "Roleplay Real Life Scenarios" },
  { id: "prepare_opportunity", label: "Opportunity Preparation" },
  { id: "build_brand", label: "Building Brand Awareness" },
  { id: "dating_situation", label: "Dating Situation" },
  { id: "networking_situation", label: "Networking Situation" },
  { id: "exploring", label: "Just Exploring" },
  
  { id: "other", label: "Other" },
] as const;

const DESCRIPTOR_OPTIONS = [
  { id: "student", label: "Student" },
  { id: "casual", label: "Casual" },
  { id: "employee", label: "Employee" },
  { id: "manager", label: "Manager" },
  { id: "executive", label: "Executive" },
  { id: "partner", label: "Partner" },
  { id: "friend", label: "Friend" },
] as const;

const SCENARIO_OPTIONS = [
  "Job Interviews",
  "Salary Negotiations",
  "Difficult Conversations",
  "Dating Situation",
  "Public Speaking",
  "Performance Review",
  "Networking",
  "High Stakes Client",
] as const;

const FEEDBACK_OPTIONS = [
  "Content of answers",
  "Tone & Confidence",
  "Conciseness",
  "Storytelling",
  "Confidence & Clarity",
  "Gaps in Voice",
  "Delivery & Engagement",
  "Other",
] as const;

function toggleInList(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((x) => x !== value)
    : [...list, value];
}

const TOTAL_STEPS = 5;

export function OnboardingExperience() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [stepError, setStepError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [industry, setIndustry] = useState("");

  const [intent, setIntent] = useState<string>("");
  const [intentOther, setIntentOther] = useState("");

  const [descriptor, setDescriptor] = useState<string>("");
  const [aspiringRole, setAspiringRole] = useState("");

  const [scenarios, setScenarios] = useState<string[]>([]);
  const [feedbackFocus, setFeedbackFocus] = useState<string[]>([]);

  const sec1 = useMemo(
    () =>
      Boolean(fullName.trim() && city.trim() && country.trim()),
    [fullName, city, country],
  );

  const sec2 = useMemo(() => {
    if (!intent) return false;
    if (intent === "other") return intentOther.trim().length > 0;
    return true;
  }, [intent, intentOther]);

  const sec3 = useMemo(() => Boolean(descriptor), [descriptor]);

  const sec4 = useMemo(
    () => scenarios.length > 0 && feedbackFocus.length > 0,
    [scenarios, feedbackFocus],
  );

  /** 0% on step 1, then +20% each time the user advances (step 2 → 20%, …, step 5 → 80%). */
  const progressPercent = (step - 1) * 20;

  const intentLabel =
    intent === "other"
      ? intentOther.trim()
      : INTENT_OPTIONS.find((o) => o.id === intent)?.label ?? "";

  function validateCurrentStep(): boolean {
    if (step === 1) {
      if (!sec1) {
        setStepError("Please fill in name, city, and country.");
        return false;
      }
      return true;
    }
    if (step === 2) {
      if (!sec2) {
        setStepError(
          intent === "other"
            ? "Please describe your goal."
            : "Please choose why you’re here.",
        );
        return false;
      }
      return true;
    }
    if (step === 3) {
      if (!sec3) {
        setStepError("Please choose what best describes you.");
        return false;
      }
      return true;
    }
    if (step === 4) {
      if (!sec4) {
        setStepError(
          "Please select at least one scenario and one feedback area.",
        );
        return false;
      }
      return true;
    }
    return true;
  }

  function goNext() {
    setStepError(null);
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function goBack() {
    setStepError(null);
    setSaveError(null);
    setStep((s) => Math.max(s - 1, 1));
  }

  async function saveAndRedirect(wantsUpload: boolean) {
    setSaveError(null);

    if (!sec1 || !sec2 || !sec3 || !sec4) {
      setSaveError("Something is incomplete. Go back and check your answers.");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setSaving(false);
      router.push("/login?next=/onboarding");
      return;
    }

    const { error } = await supabase.from("onboarding_profiles").upsert(
      {
        user_id: user.id,
        full_name: fullName.trim(),
        city: city.trim(),
        country: country.trim(),
        age_range: ageRange || null,
        industry: industry || null,
        intent: intentLabel,
        intent_other: intent === "other" ? intentOther.trim() : null,
        current_descriptor: descriptor,
        aspiring_role: aspiringRole.trim() || null,
        practice_scenarios: scenarios,
        feedback_focus: feedbackFocus,
        wants_document_upload: wantsUpload,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );

    setSaving(false);

    if (error) {
      setSaveError(error.message);
      return;
    }

    router.push(wantsUpload ? "/documents" : "/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-40 border-b border-white/40 bg-white/55 px-4 py-4 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/landing"
              className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <Image
                src="/logo.svg"
                alt="Nova"
                width={56}
                height={56}
                className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
              />
              <div className="text-left">
                <p className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                  Nova
                </p>
                <p className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-xs font-semibold text-transparent sm:text-sm">
                  Roleplay &amp; Interview Prep
                </p>
              </div>
            </Link>
            <span className="text-xs font-medium text-slate-500 sm:text-sm">
              Step {step} of {TOTAL_STEPS}
            </span>
          </div>
          <div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/50">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-[width] duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-1.5 text-center text-xs text-slate-500">
              {progressPercent}% complete
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <div className="glass-panel min-h-[320px] p-6 sm:min-h-[360px] sm:p-8">
          {step === 1 ? (
            <>
              <h2 className="text-lg font-semibold text-slate-900">
                1. Basic profile
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Name, location, and optional details.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Full name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="city"
                    className="text-sm font-semibold text-slate-800"
                  >
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="country"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Country <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="age"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Age
                  </label>
                  <select
                    id="age"
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                    className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  >
                    {AGE_OPTIONS.map((o) => (
                      <option key={o.label} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="industry"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Industry
                  </label>
                  <select
                    id="industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  >
                    {INDUSTRY_OPTIONS.map((o) => (
                      <option key={o.label} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <h2 className="text-lg font-semibold text-slate-900">2. Your Intent & Goals </h2>
              <p className="mt-1 text-sm text-slate-600">
                Why are you here? Choose one.{" "}
                <span className="text-red-500">*</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {INTENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIntent(opt.id)}
                    className={`rounded-full px-4 py-2 text-sm transition-colors ${
                      intent === opt.id
                        ? "bg-linear-to-r from-purple-300 to-blue-500 text-white shadow-md"
                        : "glass-button text-slate-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {intent === "other" ? (
                <div className="mt-4">
                  <label
                    htmlFor="intentOther"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Tell us more <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="intentOther"
                    value={intentOther}
                    onChange={(e) => setIntentOther(e.target.value)}
                    placeholder="Describe your goal"
                    className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  />
                </div>
              ) : null}
            </>
          ) : null}

          {step === 3 ? (
            <>
              <h2 className="text-lg font-semibold text-slate-900">
                3. What best describes you right now?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Pick one option. <span className="text-red-500">*</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {DESCRIPTOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDescriptor(opt.id)}
                    className={`rounded-full px-4 py-2 text-sm font-light capitalize transition-colors ${
                      descriptor === opt.id
                        ? "bg-linear-to-r from-purple-300 to-blue-500 text-white shadow-md"
                        : "glass-button text-slate-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <label
                  htmlFor="aspiringRole"
                  className="text-sm font-semibold text-slate-800"
                >
                  Aspiring role or career focus (optional)
                </label>
                <input
                  id="aspiringRole"
                  value={aspiringRole}
                  onChange={(e) => setAspiringRole(e.target.value)}
                  placeholder="Consultant, Engineer, etc."
                  className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                />
              </div>
            </>
          ) : null}

          {step === 4 ? (
            <>
              <h2 className="text-lg font-semibold text-slate-900">
                4. Practice &amp; feedback
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Select all that apply for each question.{" "}
                <span className="text-red-500">*</span>
              </p>

              <div className="mt-6">
                <p className="text-sm font-semibold text-slate-800">
                  What type of scenarios do you want to practice?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SCENARIO_OPTIONS.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        setScenarios((s) => toggleInList(s, label))
                      }
                      className={`rounded-full px-3 py-2 text-sm transition-colors ${
                        scenarios.includes(label)
                          ? "bg-linear-to-r from-purple-300 to-blue-500 text-white shadow-md"
                          : "glass-button text-slate-800"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm font-semibold text-slate-800">
                  What do you want feedback on?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FEEDBACK_OPTIONS.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        setFeedbackFocus((f) => toggleInList(f, label))
                      }
                      className={`rounded-full px-3 py-2 text-sm  transition-colors ${
                        feedbackFocus.includes(label)
                          ? "bg-linear-to-r from-purple-300 to-blue-500 text-white shadow-md"
                          : "glass-button text-slate-800"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : null}

          {step === 5 ? (
            <>
              <h2 className="text-lg font-bold text-slate-900">5. Documents</h2>
              <p className="mt-2 text-sm text-slate-600">
                Do you want to upload any documents (Resume, Emails, Statement of Work, etc.) now?
              </p>
              {saveError ? (
                <p className="mt-3 text-sm font-medium text-red-600" role="alert">
                  {saveError}
                </p>
              ) : null}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveAndRedirect(true)}
                  className="glass-button-primary flex-1 rounded-full py-3.5 text-center text-base font-semibold text-slate-50 disabled:opacity-60 hover:bg-slate-500"
                >
                  {saving ? "Saving…" : "Yes, Upload Documents"}
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => saveAndRedirect(false)}
                  className="glass-button flex-1 rounded-full py-3.5 text-center text-base font-semibold text-slate-800 disabled:opacity-60 hover:bg-slate-200"
                >
                  {saving ? "Saving…" : "No, go to dashboard"}
                </button>
              </div>
            </>
          ) : null}

          {stepError ? (
            <p
              className="mt-6 text-sm font-medium text-red-600"
              role="alert"
            >
              {stepError}
            </p>
          ) : null}

          {step < 5 ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="glass-button order-2 rounded-full px-6 py-3 text-base font-semibold text-slate-800 sm:order-1 hover:brightness-70"
                >
                  Back
                </button>
              ) : (
                <span className="order-2 hidden sm:order-1 sm:block" />
              )}
              <button
                type="button"
                onClick={goNext}
                className="glass-button-primary order-1 rounded-full px-8 py-3.5 text-base font-semibold text-slate-50 sm:order-2 sm:ml-auto hover:bg-slate-600"
              >
                Continue
              </button>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
