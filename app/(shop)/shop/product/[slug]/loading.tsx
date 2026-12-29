export default function Loading() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white" aria-busy="true">
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-[clamp(104px,12vh,132px)] sm:px-8 lg:px-10">
        {/* Breadcrumb skeleton */}
        <div className="mb-8 h-4 w-48 animate-pulse rounded-vee bg-vee-wash" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Gallery skeleton */}
          <div className="flex flex-col gap-4">
            <div className="aspect-[4/5] w-full animate-pulse rounded-vee border border-vee-line-soft bg-vee-wash" />
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[4/5] w-20 shrink-0 animate-pulse rounded-vee bg-vee-wash-soft"
                />
              ))}
            </div>
          </div>

          {/* Details skeleton */}
          <div className="flex flex-col">
            <div className="mb-2 h-4 w-24 animate-pulse rounded-vee bg-vee-wash" />
            <div className="mb-4 h-10 w-3/4 animate-pulse rounded-vee bg-vee-wash" />
            <div className="mb-6 h-8 w-32 animate-pulse rounded-vee bg-vee-wash" />
            <div className="mb-2 h-4 w-full animate-pulse rounded-vee bg-vee-wash-soft" />
            <div className="mb-2 h-4 w-5/6 animate-pulse rounded-vee bg-vee-wash-soft" />
            <div className="mb-8 h-4 w-4/6 animate-pulse rounded-vee bg-vee-wash-soft" />

            <div className="mb-3 h-4 w-24 animate-pulse rounded-vee bg-vee-wash" />
            <div className="mb-8 flex gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-11 w-11 animate-pulse rounded-vee bg-vee-wash" />
              ))}
            </div>

            <div className="mb-3 h-4 w-16 animate-pulse rounded-vee bg-vee-wash" />
            <div className="mb-8 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-11 w-14 animate-pulse rounded-vee bg-vee-wash" />
              ))}
            </div>

            <div className="mb-8 h-24 w-full animate-pulse rounded-vee bg-vee-wash-soft" />
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="h-[52px] flex-1 animate-pulse rounded-vee bg-vee-wash" />
              <div className="h-[52px] flex-1 animate-pulse rounded-vee bg-vee-wash" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
