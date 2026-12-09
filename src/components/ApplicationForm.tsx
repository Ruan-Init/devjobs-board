"use client";

import { useState, type FormEvent } from "react";

const APPLIED_KEY = "devjobs-board:applied";

interface ApplicationFormProps {
  jobId: string;
  jobTitle: string;
}

export default function ApplicationForm({ jobId, jobTitle }: ApplicationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, name, email, portfolioUrl, coverLetter }),
      });
      const data = (await res.json()) as { ok?: boolean; applicationId?: string; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      setApplicationId(data.applicationId ?? "received");
      try {
        const stored = JSON.parse(localStorage.getItem(APPLIED_KEY) ?? "[]") as string[];
        if (!stored.includes(jobId)) {
          localStorage.setItem(APPLIED_KEY, JSON.stringify([...stored, jobId]));
        }
      } catch {
        // localStorage unavailable — the confirmation still stands.
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (applicationId) {
    return (
      <div
        role="status"
        className="rounded-2xl border-2 border-mint bg-mint-soft p-6 text-center"
      >
        <span
          aria-hidden="true"
          className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-mint font-display text-xl font-black text-white"
        >
          ✓
        </span>
        <h2 className="mt-3 font-display text-lg font-extrabold tracking-tight text-mint">
          Application sent!
        </h2>
        <p className="mt-1 text-sm font-medium text-ink-soft">
          Thanks, {name.split(" ")[0]}. Your application for <strong>{jobTitle}</strong> was received.
          The hiring team will contact you at <strong>{email}</strong>.
        </p>
        <p className="mt-2 font-mono text-xs font-semibold text-ink-soft">
          Reference: {applicationId}
        </p>
        <p className="mt-3 text-xs text-ink-soft">
          Demo note: applications are stored in memory on the server and in your browser only.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border-2 border-ink/20 bg-paper px-3 py-2 text-sm font-medium text-ink placeholder:text-ink-soft/60 focus:border-ember focus:outline-none focus:ring-4 focus:ring-ember/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label={`Apply for ${jobTitle}`}>
      <div>
        <label htmlFor="app-name" className="mb-1 block text-sm font-semibold text-ink">
          Full name *
        </label>
        <input
          id="app-name"
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ada Lovelace"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="app-email" className="mb-1 block text-sm font-semibold text-ink">
          Email *
        </label>
        <input
          id="app-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ada@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="app-portfolio" className="mb-1 block text-sm font-semibold text-ink">
          Portfolio / GitHub URL <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <input
          id="app-portfolio"
          type="url"
          value={portfolioUrl}
          onChange={(e) => setPortfolioUrl(e.target.value)}
          placeholder="https://github.com/yourname"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="app-cover" className="mb-1 block text-sm font-semibold text-ink">
          Cover letter * <span className="font-normal text-ink-soft">(min. 20 characters)</span>
        </label>
        <textarea
          id="app-cover"
          required
          minLength={20}
          rows={5}
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder="Tell the team why you're a great fit for this role…"
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border-2 border-ember-deep bg-ember-soft px-3 py-2 text-sm font-semibold text-ember-ink">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-ember px-4 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-white shadow-pop-sm transition hover:bg-ember-deep active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
