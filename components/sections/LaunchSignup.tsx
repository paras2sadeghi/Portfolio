"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/content";

// The games' Supabase project. The publishable key is meant to be public: it
// can only call join_launch_list(), never read the list
// (see supabase/migrations/20261223050000_launch_signups.sql).
const SUPABASE_URL = "https://gzhtrkcervvdjhznmupx.supabase.co";
const SUPABASE_KEY = "sb_publishable_qM1KClqLCjkdMCy8wsYXrg_gOITtW6y";

type Status = "idle" | "sending" | "done" | "invalid" | "failed";

/** "Tell me when it's on iPhone": one email field on the games page. */
export default function LaunchSignup() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    // Hidden field: people leave it empty, bots tend to fill it in.
    if (data.get("website")) {
      setStatus("done");
      return;
    }
    const field = data.get("email");
    const email = typeof field === "string" ? field.trim() : "";
    if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/join_launch_list`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_email: email }),
        signal: AbortSignal.timeout(15000),
      });
      setStatus(res.ok ? "done" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const error =
    status === "invalid"
      ? "That email looks a bit off. Mind checking it?"
      : status === "failed"
        ? "That didn’t go through. Give it another try in a moment."
        : "";

  return (
    <section
      aria-labelledby="launch-signup-title"
      className="mt-16 grid gap-8 border-t border-foreground/15 pt-10 md:mt-24 md:grid-cols-2 md:gap-12 md:pt-14"
    >
      <div>
        <h2
          id="launch-signup-title"
          className="font-serif text-4xl font-normal leading-[1.05] tracking-[-0.02em] md:text-5xl"
        >
          Coming to iPhone<span className="text-[#DB2777]">.</span>
        </h2>
        <p className="mt-4 max-w-[460px] text-base leading-relaxed text-muted">
          Leave your email and I’ll tell you when the games land on the App Store. The cat would do
          it, but he pushed the keyboard off the desk.
        </p>
      </div>

      <div className="md:pt-2">
        {status !== "done" && (
          <form onSubmit={submit} noValidate>
            <label htmlFor="launch-email" className="block text-sm font-medium">
              Your email
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="launch-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                aria-invalid={status === "invalid"}
                aria-describedby="launch-message launch-privacy"
                onChange={() => error && setStatus("idle")}
                className="h-12 w-full min-w-0 shrink-0 rounded-full sm:w-auto sm:flex-1 border border-foreground/50 bg-white px-5 text-base outline-none placeholder:text-muted focus-visible:border-[#DB2777] focus-visible:ring-2 focus-visible:ring-[#DB2777]/40"
              />
              <button
                type="submit"
                aria-disabled={status === "sending"}
                className="h-12 shrink-0 rounded-full bg-foreground px-6 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#DB2777]"
              >
                {status === "sending" ? "Sending…" : "Tell me at launch"}
              </button>
            </div>
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
          </form>
        )}
        <p
          id="launch-message"
          role="status"
          className={
            status === "done"
              ? "font-serif text-2xl md:text-3xl"
              : "mt-3 min-h-5 text-sm text-[#BE185D]"
          }
        >
          {status === "done" ? "You’re on the list. See you on launch day!" : error}
        </p>
        <p id="launch-privacy" className="mt-3 max-w-[460px] text-xs leading-relaxed text-muted">
          Only used for the iPhone launch news, and kept with Supabase in the US. Want off the list?{" "}
          <a
            href={`mailto:${profile.email}`}
            className="underline underline-offset-2 hover:text-foreground"
          >
            Email me
          </a>{" "}
          and I’ll delete it.
        </p>
      </div>
    </section>
  );
}
