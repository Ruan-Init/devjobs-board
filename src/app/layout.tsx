import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevJobs Board — Developer jobs, remote & on-site",
    template: "%s | DevJobs Board",
  },
  description:
    "Find developer jobs: remote, hybrid and on-site positions for junior, mid-level and senior engineers. Search by stack, level and salary.",
  openGraph: {
    title: "DevJobs Board — Developer jobs",
    description:
      "Find developer jobs: remote, hybrid and on-site positions for junior, mid-level and senior engineers.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <Link href="/" className="text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
              DevJobs<span className="text-zinc-900 dark:text-zinc-50"> Board</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium">
              <Link href="/" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">
                Browse jobs
              </Link>
              <a
                href="https://github.com/Ruan-Init"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">{children}</main>

        <footer className="border-t border-zinc-200 bg-white py-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto w-full max-w-5xl px-4 text-center text-sm text-zinc-500 sm:px-6 dark:text-zinc-400">
            <p>
              DevJobs Board — a portfolio project by{" "}
              <a
                href="https://github.com/Ruan-Init"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Ruan Carlos Espindola da Silva
              </a>
              .
            </p>
            <p className="mt-1 text-xs">
              All listings are demonstration data served from a mock API — no real jobs or applications.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
