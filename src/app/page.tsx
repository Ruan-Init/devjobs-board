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
      <section className="dot-grid mb-8 rounded-2xl border-2 border-ink bg-surface p-6 shadow-pop sm:p-8">
        <div aria-hidden="true" className="mb-5 flex">
          <div className="h-1.5 w-16 bg-ember" />
          <div className="h-1.5 flex-1 bg-ink" />
        </div>
        <h1 className="font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl">
          Find your next <span className="text-ember">dev job</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-ink-soft">
          Search developer positions by keyword, work type, level, technology and salary. Every listing
          below is demonstration data — try the filters and apply to see the flow.
        </p>
      </section>
      <JobBoard />
    </div>
  );
}
