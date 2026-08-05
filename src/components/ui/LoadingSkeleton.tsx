export default function LoadingSkeleton() {
  return (
    <main
      tabIndex={-1}
      aria-busy="true"
      aria-label="Cargando contenido"
      className="min-h-[100svh] bg-transparent pt-24 sm:pt-28 pb-16 px-4 sm:px-6"
    >
      <div className="mx-auto w-full max-w-7xl flex flex-col gap-6">
        <div className="h-10 w-40 animate-pulse rounded-full bg-surface/60" />

        <div className="rounded-3xl border border-soft bg-surface-elevated/70 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-5">
              <div className="h-4 w-24 animate-pulse rounded-md bg-surface" />
              <div className="h-10 w-3/4 animate-pulse rounded-lg bg-surface" />
              <div className="h-5 w-full animate-pulse rounded-md bg-surface/70" />
              <div className="h-5 w-5/6 animate-pulse rounded-md bg-surface/70" />
              <div className="flex gap-3 pt-2">
                <div className="h-12 w-44 animate-pulse rounded-xl bg-surface" />
                <div className="h-12 w-44 animate-pulse rounded-xl bg-surface/70" />
              </div>
            </div>
            <div className="h-72 w-full animate-pulse rounded-2xl bg-surface/50" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-48 animate-pulse rounded-2xl border border-soft bg-surface-elevated/45"
            />
          ))}
        </div>
      </div>
    </main>
  );
}