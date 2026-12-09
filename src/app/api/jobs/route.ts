import { NextResponse, type NextRequest } from "next/server";
import { JOBS, filterJobs, type JobFilters, type Level, type WorkType } from "@/lib/jobs";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const workType = params.get("workType");
  const level = params.get("level");
  const stack = params.get("stack");
  const minSalary = params.get("minSalary");

  const filters: JobFilters = {
    query: params.get("q") ?? undefined,
    workType: isWorkType(workType) ? workType : "all",
    level: isLevel(level) ? level : "all",
    stack: stack ?? "all",
    minSalary: minSalary ? Number(minSalary) || undefined : undefined,
  };

  const jobs = filterJobs(JOBS, filters);
  return NextResponse.json({ total: jobs.length, jobs });
}

function isWorkType(value: string | null): value is WorkType {
  return value === "remote" || value === "onsite" || value === "hybrid";
}

function isLevel(value: string | null): value is Level {
  return value === "junior" || value === "mid" || value === "senior";
}
