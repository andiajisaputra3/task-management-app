import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SectionCards } from "@/components/section-cards"

import { getCurrentUser } from "@/lib/get-current-user"
import { Suspense } from "react"
import { connection } from "next/server"
import { getTaskChartData } from "./statistics"

export async function DashboardContent() {
    await connection();
    
    const user = await getCurrentUser();
    const chartData = await getTaskChartData();

    return (
        <>
            <div className="p-6">
                <h1 className="text-2xl font-bold">
                    Dashboard
                </h1>

                <p>Welcome {user?.name}.</p>
            </div>
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <SectionCards />
                <div className="px-4 lg:px-6">
                    <ChartAreaInteractive data={chartData} />
                </div>
            </div>
        </>
    )
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="flex-1" />}>
            <DashboardContent />
        </Suspense>
    )
}
