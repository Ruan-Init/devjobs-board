import Link from "next/link";
import { formatDate, formatSalary, LEVEL_LABELS, WORK_TYPE_LABELS, type Job } from "@/lib/jobs";

interface JobCardProps {
  job: Job;
  applied?: boolean;
}

const WORK_TYPE_BADGE: Record<Job["workType"], string> = {
  remote: "bg-ink text-cream",
  hybrid: "bg-gold text-ink",
  onsite: "border-2 border-ink/25 text-ink",
};

const LEVEL_BADGE: Record<Job["level"], string> = {
  junior: "bg-mint-soft text-mint",
  mid: "bg-ember-soft text-ember-ink",
  senior: "bg-ember text-white",
};

export default function JobCard({ job, applied }: JobCardProps) {
  const initials = job.company.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();

  return (
    <article className="rounded-2xl border-2 border-ink bg-surface p-5 shadow-pop-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-pop-ember">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ember font-display text-base font-black text-white"
          >
            {initials}
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-extrabold leading-tight tracking-tight text-ink">
              <Link href={`/jobs/${job.id}`} className="hover:text-ember hover:underline">
                {job.title}
              </Link>
            </h2>
            <p className="mt-0.5 text-sm font-medium text-ink-soft">
              {job.company} · {job.location}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-ember px-3 py-1 font-mono text-xs font-bold text-white">
          {formatSalary(job)}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${WORK_TYPE_BADGE[job.workType]}`}
        >
          {WORK_TYPE_LABELS[job.workType]}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${LEVEL_BADGE[job.level]}`}>
          {LEVEL_LABELS[job.level]}
        </span>
        {job.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-line bg-paper px-2 py-1 font-mono text-[11px] font-semibold text-ink-soft"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">{job.description}</p>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          Posted {formatDate(job.postedAt)}
        </span>
        <div className="flex items-center gap-3">
          {applied && (
            <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-white">
              ✓ Applied
            </span>
          )}
          <Link
            href={`/jobs/${job.id}`}
            className="font-display text-sm font-extrabold text-ember hover:underline"
          >
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}
