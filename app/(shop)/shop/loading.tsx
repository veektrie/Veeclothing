export default function Loading() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white" aria-busy="true">
      <div className="pt-[clamp(104px,12vh,132px)]">
        {/* Header band skeleton */}
        <div className="bg-vee-navy-deep">
          <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
            <div className="mb-4 h-4 w-28 animate-pulse rounded-vee bg-white/20" />
            <div className="h-10 w-64 max-w-full animate-pulse rounded-vee bg-white/20" />
            <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded-vee bg-white/20" />
            <div className="mt-3 h-4 w-40 animate-pulse rounded-vee bg-white/20" />
          </div>
        </div>

        {/* Toolbar skeleton */}
        <div className="border-b border-vee-line-soft">
          <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-5 py-3 sm:px-8 lg:px-10">
            <div className="h-5 w-44 animate-pulse rounded-vee bg-vee-wash" />
            <div className="ml-auto h-11 w-32 animate-pulse rounded-vee bg-vee-wash" />
          </div>
        </div>

        {/* Filters and grid skeleton */}
        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
            <div className="hidden w-60 shrink-0 flex-col gap-6 lg:flex">
              {[1, 2, 3, 4].map((i) => (
                <div key={i}>
                  <div className="mb-2 h-4 w-20 animate-pulse rounded-vee bg-vee-wash" />
                  <div className="h-11 w-full animate-pulse rounded-vee bg-vee-wash-soft" />
                  <div className="mt-2 h-11 w-full animate-pulse rounded-vee bg-vee-wash-soft" />
                </div>
              ))}
            </div>
            <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-vee border border-vee-line-soft bg-white"
                >
                  <div className="aspect-[4/5] animate-pulse bg-vee-wash" />
                  <div className="flex flex-col gap-2 px-4 py-4">
                    <div className="h-5 w-3/4 animate-pulse rounded-vee bg-vee-wash" />
                    <div className="h-4 w-full animate-pulse rounded-vee bg-vee-wash-soft" />
                    <div className="mt-2 h-5 w-20 animate-pulse rounded-vee bg-vee-wash" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
