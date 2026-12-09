import { NextResponse, type NextRequest } from "next/server";
import { getJobById } from "@/lib/jobs";

export interface Application {
  id: string;
  jobId: string;
  name: string;
  email: string;
  portfolioUrl?: string;
  coverLetter: string;
  createdAt: string;
}

// Demo-only in-memory store. Data is lost when the server restarts.
// A real implementation would persist applications in a database.
const applications: Application[] = [];

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { jobId, name, email, portfolioUrl, coverLetter } = body as Record<string, unknown>;

  if (typeof jobId !== "string" || !getJobById(jobId)) {
    return NextResponse.json({ error: "Unknown job." }, { status: 400 });
  }
  if (typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (typeof coverLetter !== "string" || coverLetter.trim().length < 20) {
    return NextResponse.json(
      { error: "Please write a short cover letter (at least 20 characters)." },
      { status: 400 },
    );
  }
  if (portfolioUrl !== undefined && portfolioUrl !== "" && typeof portfolioUrl !== "string") {
    return NextResponse.json({ error: "Invalid portfolio URL." }, { status: 400 });
  }

  const application: Application = {
    id: `app_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    jobId,
    name: name.trim(),
    email: email.trim(),
    portfolioUrl: typeof portfolioUrl === "string" && portfolioUrl.trim() ? portfolioUrl.trim() : undefined,
    coverLetter: coverLetter.trim(),
    createdAt: new Date().toISOString(),
  };
  applications.push(application);

  return NextResponse.json({ ok: true, applicationId: application.id }, { status: 201 });
}
