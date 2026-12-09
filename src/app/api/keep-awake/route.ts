import { createClient } from "@supabase/supabase-js";

/**
 * Called once a day by a Vercel cron job (see vercel.json). Supabase's
 * free plan pauses a project after a week with no activity, which breaks
 * sign-in. A tiny daily read counts as activity and keeps it awake.
 *
 * If CRON_SECRET is set in Vercel, only Vercel's own cron calls are
 * accepted. Either way the route only runs one harmless read.
 */
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (
    cronSecret &&
    request.headers.get("authorization") !== `Bearer ${cronSecret}`
  ) {
    return new Response("Unauthorized", { status: 401 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );

  const { error } = await supabase
    .from("services")
    .select("id", { head: true, count: "exact" });

  if (error) {
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true, at: new Date().toISOString() });
}
