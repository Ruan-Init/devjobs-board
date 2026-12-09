import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ApplicationForm from "@/components/ApplicationForm";
import {
  formatDate,
  formatSalary,
  getJobById,
  JOBS,
  LEVEL_LABELS,
  WORK_TYPE_LABELS,
  type Job,
} from "@/lib/jobs";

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

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight">
      <span aria-hidden="true" className="h-3 w-3 shrink-0 bg-ember" />
      {children}
    </h2>
  );
}

export async function generateStaticParams() {
  return JOBS.map((job) => ({ id: job.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/jobs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) {
    return { title: "Job not found" };
  }
  const description = `${job.title} at ${job.company} — ${WORK_TYPE_LABELS[job.workType]}, ${LEVEL_LABELS[job.level]}. ${formatSalary(job)}. Stack: ${job.stack.join(", ")}.`;
  return {
    title: `${job.title} at ${job.company}`,
    description,
    openGraph: {
      title: `${job.title} at ${job.company} | DevJobs Board`,
      description,
      type: "article",
    },
  };
}

export default async function JobDetailPage({ params }: PageProps<"/jobs/[id]">) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();

  return (
    <div>
      <Link href="/" className="text-sm font-bold text-ember hover:underline">
        ← Back to all jobs
      </Link>

      <article className="mt-4 rounded-2xl border-2 border-ink bg-surface p-6 shadow-pop sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              {job.title}
            </h1>
            <p className="mt-1 text-base font-medium text-ink-soft">
              {job.company} · {job.location}
            </p>
          </div>
          <span className="rounded-full bg-ember px-3 py-1.5 font-mono text-sm font-bold text-white">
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

        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          Posted {formatDate(job.postedAt)}
        </p>

        <section className="mt-8 border-t-2 border-line pt-6">
          <SectionHeading>About the role</SectionHeading>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{job.description}</p>
        </section>

        <section className="mt-8 border-t-2 border-line pt-6">
          <SectionHeading>What you&apos;ll do</SectionHeading>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-ember">
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 border-t-2 border-line pt-6">
          <SectionHeading>Requirements</SectionHeading>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-ember">
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 border-t-2 border-line pt-6">
          <SectionHeading>Benefits</SectionHeading>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-ember">
            {job.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 border-t-2 border-line pt-6">
          <SectionHeading>About {job.company}</SectionHeading>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{job.aboutCompany}</p>
        </section>
      </article>

      <section
        id="apply"
        className="mt-6 rounded-2xl border-2 border-ink border-t-8 border-t-ember bg-surface p-6 shadow-pop sm:p-8"
      >
        <h2 className="font-display text-xl font-extrabold tracking-tight">Apply for this role</h2>
        <p className="mt-1 text-sm font-medium text-ink-soft">
          Fill in the form below. This is a demo — nothing is sent to a real employer.
        </p>
        <div className="mt-5">
          <ApplicationForm jobId={job.id} jobTitle={job.title} />
        </div>
      </section>
    </div>
  );
}
