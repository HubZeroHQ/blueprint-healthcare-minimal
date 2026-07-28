"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col justify-center px-5 py-20 sm:px-6"
    >
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-4 text-[clamp(3rem,8vw,6rem)] font-medium leading-none tracking-[-0.06em]">
        We could not open this page.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
        Try the page again. If the problem continues, return to the homepage.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 w-fit rounded-[var(--radius)] bg-evergreen px-5 py-3 font-semibold text-white"
      >
        Try again
      </button>
    </main>
  );
}
