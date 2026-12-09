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
        className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/50"
      >
        <p className="text-2xl" aria-hidden="true">
          ✓
        </p>
        <h2 className="mt-2 text-lg font-semibold text-emerald-900 dark:text-emerald-200">
          Application sent!
        </h2>
        <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
          Thanks, {name.split(" ")[0]}. Your application for <strong>{jobTitle}</strong> was received.
          The hiring team will contact you at <strong>{email}</strong>.
        </p>
        <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">
          Reference: {applicationId}
        </p>
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          Demo note: applications are stored in memory on the server and in your browser only.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label={`Apply for ${jobTitle}`}>
      <div>
        <label htmlFor="app-name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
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
        <label htmlFor="app-email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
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
        <label htmlFor="app-portfolio" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Portfolio / GitHub URL <span className="font-normal text-zinc-500">(optional)</span>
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
        <label htmlFor="app-cover" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Cover letter * <span className="font-normal text-zinc-500">(min. 20 characters)</span>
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
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
