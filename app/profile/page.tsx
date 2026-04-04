import { NovaAppHeader } from "../components/NovaAppHeader";

export default function ProfilePage() {
  return (
    <div className="min-h-screen pb-16">
      <NovaAppHeader title="Profile" />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <p className="text-sm text-slate-600">
          Manage how you show up in Nova and your practice preferences.
        </p>

        <section className="glass-panel p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">Personal</h2>
          <p className="mt-1 text-sm text-slate-600">
            This information may be shown on certificates or shared with
            coaches when you choose.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="displayName"
                className="text-sm font-semibold text-slate-800"
              >
                Display name
              </label>
              <input
                id="displayName"
                name="displayName"
                type="text"
                placeholder="Your name"
                className="glass-button mt-1.5 w-full rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-800"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                disabled
                placeholder="Synced from your login"
                className="glass-button mt-1.5 w-full cursor-not-allowed rounded-2xl border border-white/70 bg-white/40 px-4 py-3 text-base text-slate-500"
              />
              <p className="mt-1 text-xs text-slate-500">
                Email is managed by your account provider. Contact support to
                change it.
              </p>
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="bio"
                className="text-sm font-semibold text-slate-800"
              >
                Short bio (optional)
              </label>
              <textarea
                id="bio"
                name="bio"
                rows={3}
                placeholder="A sentence about your goals or background"
                className="glass-button mt-1.5 w-full resize-y rounded-2xl border border-white/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
              />
            </div>
          </div>
        </section>

        <section className="glass-panel p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">Preferences</h2>
          <p className="mt-1 text-sm text-slate-600">
            Tune how Nova responds and what you see during sessions.
          </p>
          <ul className="mt-6 space-y-4">
            <li className="flex items-start justify-between gap-4 rounded-2xl border border-white/50 bg-white/35 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">Detailed feedback</p>
                <p className="text-sm text-slate-600">
                  Longer post-session notes and suggestions.
                </p>
              </div>
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                defaultChecked
              />
            </li>
            <li className="flex items-start justify-between gap-4 rounded-2xl border border-white/50 bg-white/35 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">Email summaries</p>
                <p className="text-sm text-slate-600">
                  Weekly recap of practice and progress.
                </p>
              </div>
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
              />
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              className="glass-button rounded-full px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-500 hover:text-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              className="glass-button-primary rounded-full px-6 py-2.5 text-sm font-semibold text-slate-50 hover:shadow-lg active:scale-[0.98] hover:bg-slate-500"
            >
              Save changes
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
