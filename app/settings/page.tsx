import { NovaAppHeader } from "../components/NovaAppHeader";
import { ChevronRight } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen pb-16">
      <NovaAppHeader title="Settings" />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <p className="text-sm text-slate-600">
          Subscription, billing, and legal—everything that affects your
          account.
        </p>

        <section className="glass-panel overflow-hidden p-0 sm:p-0">
          <div className="border-b border-white/40 bg-white/30 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">Plan &amp; billing</h2>
            <p className="mt-1 text-sm text-slate-600">
              Upgrade, manage payment method, or view invoices.
            </p>
          </div>
          <div className="divide-y divide-white/40">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white/40"
            >
              <div>
                <p className="font-semibold text-slate-900">Current plan</p>
                <p className="text-sm text-slate-600">
                  Free — upgrade for more sessions and features.
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
            </button>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white/40"
            >
              <div>
                <p className="font-semibold text-slate-900">Payment method</p>
                <p className="text-sm text-slate-600">Add or update a card.</p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
            </button>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white/40"
            >
              <div>
                <p className="font-semibold text-slate-900">Invoices</p>
                <p className="text-sm text-slate-600">
                  Download past receipts.
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
            </button>
          </div>
        </section>

        <section className="glass-panel overflow-hidden p-0">
          <div className="border-b border-white/40 bg-white/30 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">Legal &amp; policies</h2>
            <p className="mt-1 text-sm text-slate-600">
              Review how Nova handles your data and your rights.
            </p>
          </div>
          <div className="divide-y divide-white/40">
            <a
              href="/terms"
              className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/40"
            >
              <span className="font-semibold text-slate-900">Terms of service</span>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
            </a>
            <a
              href="/privacy"
              className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/40"
            >
              <span className="font-semibold text-slate-900">Privacy policy</span>
              <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
            </a>
          </div>
        </section>

        <section className="glass-panel p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900">Danger zone</h2>
          <p className="mt-1 text-sm text-slate-600">
            Permanently delete your account and data. This cannot be undone.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
          >
            Delete account
          </button>
        </section>
      </div>
    </div>
  );
}
