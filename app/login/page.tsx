import { Suspense } from "react";
import { LoginContent } from "./login-content";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center text-slate-600">
          Loading…
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
