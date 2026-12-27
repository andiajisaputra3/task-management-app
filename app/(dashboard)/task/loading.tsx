import { Skeleton } from "@/components/ui/skeleton"

export default function TaskLoading() {
    return (
        <div className="space-y-6 p-6">
            <div className="space-y-2">
                <Skeleton className="h-8 w-40" />
                <Skeleton className="h-4 w-64" />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <Skeleton className="h-10 flex-1" />
                <Skeleton className="h-10 w-full sm:w-40" />
                <Skeleton className="h-10 w-full sm:w-40" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="space-y-4 rounded-xl border p-5">
                        <Skeleton className="h-5 w-2/3" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-1/2" />
                        <div className="flex gap-2">
                            <Skeleton className="h-9 w-28" />
                            <Skeleton className="h-9 w-16" />
                            <Skeleton className="h-9 w-16" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}