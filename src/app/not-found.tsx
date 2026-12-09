import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p aria-hidden="true" className="font-display text-7xl font-black tracking-tight text-ember">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-black tracking-tight">Page not found</h1>
      <p className="mt-2 font-medium text-ink-soft">
        The job or page you&apos;re looking for doesn&apos;t exist or was removed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-ember px-5 py-2.5 font-display text-sm font-extrabold text-white shadow-pop-sm transition hover:bg-ember-deep"
      >
        Browse all jobs
      </Link>
    </div>
  );
}
