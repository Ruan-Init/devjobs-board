import type { Metadata } from "next";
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
} from "@/lib/jobs";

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
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
      >
        ← Back to all jobs
      </Link>

      <article className="mt-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{job.title}</h1>
            <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">
              {job.company} · {job.location}
            </p>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
            {formatSalary(job)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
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

        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">
          Posted {formatDate(job.postedAt)}
        </p>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">About the role</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{job.description}</p>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">What you&apos;ll do</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Requirements</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">Benefits</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {job.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-semibold">About {job.company}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{job.aboutCompany}</p>
        </section>
      </article>

      <section
        id="apply"
        className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <h2 className="text-lg font-semibold">Apply for this role</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Fill in the form below. This is a demo — nothing is sent to a real employer.
        </p>
        <div className="mt-4">
          <ApplicationForm jobId={job.id} jobTitle={job.title} />
        </div>
      </section>
    </div>
  );
}
