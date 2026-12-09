import Link from "next/link";
import { formatDate, formatSalary, LEVEL_LABELS, WORK_TYPE_LABELS, type Job } from "@/lib/jobs";

interface JobCardProps {
  job: Job;
  applied?: boolean;
}

export default function JobCard({ job, applied }: JobCardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            <Link href={`/jobs/${job.id}`} className="hover:text-indigo-600 hover:underline">
              {job.title}
            </Link>
          </h2>
          <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
            {job.company} · {job.location}
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
          {formatSalary(job)}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
          {WORK_TYPE_LABELS[job.workType]}
        </span>
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
          {LEVEL_LABELS[job.level]}
        </span>
        {job.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">{job.description}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-zinc-500 dark:text-zinc-500">Posted {formatDate(job.postedAt)}</span>
        <div className="flex items-center gap-3">
          {applied && (
            <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
              ✓ Applied
            </span>
          )}
          <Link
            href={`/jobs/${job.id}`}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 hover:underline dark:text-indigo-400"
          >
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}
