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
    "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

  return (
    <section aria-label="Job search">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
        <label htmlFor="job-search" className="sr-only">
          Search jobs
        </label>
        <input
          id="job-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, company or technology…"
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
        />

        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <label className="flex flex-col gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Work type
            <select value={workType} onChange={(e) => setWorkType(e.target.value)} className={selectClass}>
              <option value="all">All types</option>
              <option value="remote">Remote</option>
              <option value="onsite">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            Level
            <select value={level} onChange={(e) => setLevel(e.target.value)} className={selectClass}>
              <option value="all">All levels</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid-level</option>
              <option value="senior">Senior</option>
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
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

          <label className="flex flex-col gap-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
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
            className="mt-3 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Clear all filters
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
        {loading ? "Loading jobs…" : `${total} ${total === 1 ? "job" : "jobs"} found`}
      </p>

      {error && (
        <div role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950/50">
          <p className="text-sm font-medium text-red-800 dark:text-red-300">{error}</p>
          <button
            type="button"
            onClick={fetchJobs}
            className="mt-2 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {loading && (
        <div className="mt-4 grid gap-4" aria-label="Loading jobs">
          {[0, 1, 2].map((i) => (
            <div key={i} className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-2 h-4 w-1/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="mt-4 h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          ))}
        </div>
      )}

      {!loading && !error && jobs.length === 0 && (
        <div className="mt-4 rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">No jobs match your filters</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Try a different keyword or clear the filters to see all open positions.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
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
