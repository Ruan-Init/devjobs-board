import type { Metadata } from "next";
import Link from "next/link";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
    images: [
      {
        url: "https://devjobs-board-ashen.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "DevJobs Board — Developer jobs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevJobs Board — Developer jobs",
    description:
      "Find developer jobs: remote, hybrid and on-site positions for junior, mid-level and senior engineers.",
    images: ["https://devjobs-board-ashen.vercel.app/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <header className="border-b-[3px] border-ember bg-coal text-cream">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="font-display text-xl font-black tracking-tight text-cream"
            >
              DevJobs<span className="text-ember"> Board</span>
            </Link>
            <nav className="flex items-center gap-5 text-sm font-semibold">
              <Link href="/" className="text-cream/70 transition hover:text-cream">
                Browse jobs
              </Link>
              <a
                href="https://github.com/Ruan-Init"
                target="_blank"
                rel="noreferrer"
                className="text-cream/70 transition hover:text-cream"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">{children}</main>

        <footer className="border-t-[3px] border-ember bg-coal py-6 text-cream">
          <div className="mx-auto w-full max-w-5xl px-4 text-center text-sm text-cream/70 sm:px-6">
            <p>
              DevJobs Board — a portfolio project by{" "}
              <a
                href="https://github.com/Ruan-Init"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-ember hover:underline"
              >
                Ruan Carlos Espindola da Silva
              </a>
              .
            </p>
            <p className="mt-1 text-xs text-cream/50">
              All listings are demonstration data served from a mock API — no real jobs or applications.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
