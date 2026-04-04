import { NextResponse } from "next/server";
import { resolvePostLoginPath } from "@/lib/auth/post-login";
import { createClient } from "@/lib/supabase/server";
import { hasCompletedOnboarding } from "@/lib/supabase/onboarding-status";

/**
 * Exchanges the auth code (e.g. email confirmation, OAuth) for a session.
 * Configure Site URL + Redirect URLs in Supabase Auth settings to include this path.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextRaw = searchParams.get("next");

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const onboarded = await hasCompletedOnboarding(supabase, user.id);
      const dest = resolvePostLoginPath(nextRaw, onboarded);
      return NextResponse.redirect(`${origin}${dest}`);
    }
  }

  return NextResponse.redirect(`${origin}/login`);
}
