import type { Metadata } from "next";
import JobBoard from "@/components/JobBoard";

export const metadata: Metadata = {
  title: "DevJobs Board — Developer jobs, remote & on-site",
  description:
    "Browse developer jobs by stack, level, work type and salary. Remote, hybrid and on-site positions for junior, mid-level and senior engineers.",
};

export default function Home() {
  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Find your next dev job</h1>
        <p className="mt-2 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          Search developer positions by keyword, work type, level, technology and salary. Every listing
          below is demonstration data — try the filters and apply to see the flow.
        </p>
      </section>
      <JobBoard />
    </div>
  );
}
