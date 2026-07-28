import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col justify-center px-5 py-20 sm:px-6"
    >
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 text-[clamp(3rem,8vw,6rem)] font-medium leading-none tracking-[-0.06em]">
        This path does not lead to care.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
        The page may have moved, or the address may be incomplete. Start again
        from the care directory or homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-5">
        <Link
          href="/care"
          className="rounded-[var(--radius)] bg-evergreen px-5 py-3 font-semibold text-white"
        >
          Find care
        </Link>
        <Link
          href="/"
          className="py-3 font-semibold text-evergreen underline underline-offset-4"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
