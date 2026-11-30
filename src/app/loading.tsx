import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <main
      className="min-h-[70vh] bg-white text-[#0c0b0b]"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header>
          <Skeleton className="h-8 w-56 rounded-lg bg-[#eff9fc] sm:h-10 sm:w-72" />
          <Skeleton className="mt-3 h-4 w-full max-w-md bg-[#eff9fc]" />
        </header>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white"
            >
              <Skeleton className="h-44 w-full rounded-none bg-[#eff9fc]" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-5 w-3/4 bg-[#eff9fc]" />
                <Skeleton className="h-3.5 w-1/2 bg-[#eff9fc]" />
                <div className="flex items-center justify-between pt-2">
                  <Skeleton className="h-6 w-20 bg-[#eff9fc]" />
                  <Skeleton className="h-9 w-24 rounded-lg bg-[#eff9fc]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <span className="sr-only">Loading content…</span>
      </div>
    </main>
  )
}
