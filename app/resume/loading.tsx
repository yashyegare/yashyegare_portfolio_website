import { Skeleton } from "@/components/ui/skeleton"

export default function ResumeLoading() {
  return (
    <div className="container page-shell">
      <div className="flex items-start gap-4 sm:gap-6">
        <Skeleton className="h-16 w-16 shrink-0 rounded-full sm:h-24 sm:w-24" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-9 w-64 max-w-full sm:h-12" />
          <Skeleton className="h-6 w-44" />
        </div>
      </div>
      <Skeleton className="mt-6 h-5 w-full max-w-2xl" />
      <div className="mt-10 space-y-4 border-t border-white/10 pt-8">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  )
}
