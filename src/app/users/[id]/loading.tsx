export default function LoadingUserDetail() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 h-4 w-32 animate-pulse rounded-md bg-muted" />
      <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <div className="h-11 bg-muted" />
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 animate-pulse rounded-full bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-6 w-1/2 animate-pulse rounded-md bg-muted" />
              <div className="h-4 w-1/3 animate-pulse rounded-md bg-muted" />
            </div>
          </div>
          <div className="my-6 h-px w-full bg-border" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
            <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
            <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
            <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
