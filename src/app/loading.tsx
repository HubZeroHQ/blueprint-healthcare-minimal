export default function Loading() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      role="status"
      className="mx-auto flex min-h-[60dvh] max-w-[var(--container-width)] items-center px-5 sm:px-6 lg:px-8"
      aria-live="polite"
      aria-busy="true"
    >
      <div>
        <p className="eyebrow">Astera Health</p>
        <h1 className="mt-4 text-2xl font-medium tracking-[-0.035em]">
          Preparing this page…
        </h1>
      </div>
    </main>
  );
}
