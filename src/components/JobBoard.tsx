"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import JobCard from "@/components/JobCard";
import { ALL_STACKS, type Job } from "@/lib/jobs";

const APPLIED_KEY = "devjobs-board:applied";

function readAppliedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(APPLIED_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

export default function JobBoard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [workType, setWorkType] = useState("all");
  const [level, setLevel] = useState("all");
  const [stack, setStack] = useState("all");
  const [minSalary, setMinSalary] = useState("0");

  const [appliedIds] = useState<Set<string>>(() => {
    // Lazy initializer: runs once on mount; guarded for SSR where localStorage is unavailable.
    if (typeof window === "undefined") return new Set();
    return readAppliedIds();
  });
  const abortRef = useRef<AbortController | null>(null);

  const fetchJobs = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (workType !== "all") params.set("workType", workType);
      if (level !== "all") params.set("level", level);
      if (stack !== "all") params.set("stack", stack);
      if (minSalary !== "0") params.set("minSalary", minSalary);

      const res = await fetch(`/api/jobs?${params.toString()}`, { signal: controller.signal });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      const data = (await res.json()) as { total: number; jobs: Job[] };
      setJobs(data.jobs);
      setTotal(data.total);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Could not load jobs. Please check your connection and try again.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [query, workType, level, stack, minSalary]);

  // Debounce the text search so we don't fire a request on every keystroke.
  useEffect(() => {
    const timer = setTimeout(fetchJobs, 300);
    return () => clearTimeout(timer);
  }, [fetchJobs]);

  const hasActiveFilters = useMemo(
    () => query.trim() !== "" || workType !== "all" || level !== "all" || stack !== "all" || minSalary !== "0",
    [query, workType, level, stack, minSalary],
  );

  const clearFilters = () => {
    setQuery("");
    setWorkType("all");
    setLevel("all");
    setStack("all");
    setMinSalary("0");
  };

  const selectClass =
    "rounded-lg border-2 border-ink/20 bg-paper px-3 py-2 text-sm font-medium text-ink focus:border-ember focus:outline-none focus:ring-4 focus:ring-ember/20";

  return (
    <section aria-label="Job search">
      <div className="rounded-2xl border-2 border-ink bg-surface p-4 shadow-pop sm:p-5">
        <label htmlFor="job-search" className="sr-only">
          Search jobs
        </label>
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="job-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, company or technology…"
            className="w-full rounded-xl border-2 border-ink/20 bg-paper py-2.5 pl-10 pr-4 text-sm font-medium text-ink placeholder:text-ink-soft/60 focus:border-ember focus:outline-none focus:ring-4 focus:ring-ember/20"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
            Work type
            <select value={workType} onChange={(e) => setWorkType(e.target.value)} className={selectClass}>
              <option value="all">All types</option>
              <option value="remote">Remote</option>
              <option value="onsite">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
            Level
            <select value={level} onChange={(e) => setLevel(e.target.value)} className={selectClass}>
              <option value="all">All levels</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid-level</option>
              <option value="senior">Senior</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
            Technology
            <select value={stack} onChange={(e) => setStack(e.target.value)} className={selectClass}>
              <option value="all">All technologies</option>
              {ALL_STACKS.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
            Minimum salary
            <select value={minSalary} onChange={(e) => setMinSalary(e.target.value)} className={selectClass}>
              <option value="0">Any salary</option>
              <option value="40000">$40k+</option>
              <option value="60000">$60k+</option>
              <option value="80000">$80k+</option>
              <option value="100000">$100k+</option>
              <option value="130000">$130k+</option>
            </select>
          </label>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 text-sm font-bold text-ember hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      <p className="mt-6 font-display text-lg font-extrabold tracking-tight" aria-live="polite">
        {loading ? (
          "Loading jobs…"
        ) : (
          <>
            <span className="text-ember">{total}</span> {total === 1 ? "job" : "jobs"} found
          </>
        )}
      </p>

      {error && (
        <div role="alert" className="mt-4 rounded-2xl border-2 border-ember-deep bg-ember-soft p-4">
          <p className="text-sm font-bold text-ember-ink">{error}</p>
          <button
            type="button"
            onClick={fetchJobs}
            className="mt-3 rounded-lg bg-ember px-4 py-2 text-sm font-bold text-white shadow-pop-sm transition hover:bg-ember-deep"
          >
            Try again
          </button>
        </div>
      )}

      {loading && (
        <div className="mt-4 grid gap-4" aria-label="Loading jobs">
          {[0, 1, 2].map((i) => (
            <div key={i} className="animate-pulse rounded-2xl border-2 border-ink/10 bg-surface p-5 shadow-pop-sm">
              <div className="h-5 w-2/3 rounded bg-line" />
              <div className="mt-2 h-4 w-1/3 rounded bg-line" />
              <div className="mt-4 h-4 w-full rounded bg-line" />
            </div>
          ))}
        </div>
      )}

      {!loading && !error && jobs.length === 0 && (
        <div className="mt-4 rounded-2xl border-2 border-dashed border-ink/40 bg-surface p-10 text-center">
          <p className="font-display text-2xl font-black tracking-tight">No jobs match your filters</p>
          <p className="mt-1 text-sm font-medium text-ink-soft">
            Try a different keyword or clear the filters to see all open positions.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-lg bg-ember px-5 py-2.5 font-display text-sm font-extrabold text-white shadow-pop-sm transition hover:bg-ember-deep"
          >
            Clear filters
          </button>
        </div>
      )}

      {!loading && !error && jobs.length > 0 && (
        <div className="mt-4 grid gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} applied={appliedIds.has(job.id)} />
          ))}
        </div>
      )}
    </section>
  );
}
