// Placeholder shown by loading.tsx the moment a link is clicked, while the page's data loads.
export default function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading page" className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card space-y-4 p-5">
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-line" />
            <div className="h-7 w-3/4 animate-pulse rounded-xl bg-line" />
          </div>
        ))}
      </div>
      <div className="card space-y-6 p-5 sm:p-7">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="size-11 shrink-0 animate-pulse rounded-full bg-line" />
            <div className="flex-1 space-y-2.5">
              <div className="h-3 w-2/5 animate-pulse rounded-full bg-line" />
              <div className="h-3 w-3/5 animate-pulse rounded-full bg-line" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
