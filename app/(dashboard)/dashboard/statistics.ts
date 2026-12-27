import "server-only"

import { getCurrentUser } from "@/lib/get-current-user"
import prisma from "@/lib/prisma"

export async function getTaskStatistics() {
    const user = await getCurrentUser()

    const [total, todo, inProgress, done] = await Promise.all([
        prisma.task.count({
            where: { userId: user.id },
        }),
        prisma.task.count({
            where: {
                userId: user.id,
                status: "TODO",
            },
        }),
        prisma.task.count({
            where: {
                userId: user.id,
                status: "IN_PROGRESS",
            },
        }),
        prisma.task.count({
            where: {
                userId: user.id,
                status: "DONE",
            },
        }),
    ])

    const completionRate = total === 0 ? 0 : Math.round((done / total) * 100)

    return {
        total,
        todo,
        inProgress,
        done,
        completionRate,
    }
}

export async function getTaskChartData() {
    const user = await getCurrentUser()

    const startDate = new Date()
    startDate.setUTCHours(0, 0, 0, 0)
    startDate.setUTCDate(startDate.getUTCDate() - 89)

    const tasks = await prisma.task.findMany({
        where: {
            userId: user.id,
            createdAt: {
                gte: startDate,
            },
        },
        select: {
            createdAt: true,
            status: true,
        },
        orderBy: {
            createdAt: "asc",
        },
    })

    const chartData = Array.from({ length: 90 }, (_, index) => {
        const date = new Date(startDate)
        date.setUTCDate(date.getUTCDate() + index)

        return {
            date: date.toISOString().slice(0, 10),
            todo: 0,
            inProgress: 0,
            done: 0,
        }
    })

    const dateMap = new Map(
        chartData.map((item) => [item.date, item])
    )

    for (const task of tasks) {
        const date = task.createdAt.toISOString().slice(0, 10)
        const item = dateMap.get(date)

        if (!item) continue

        if (task.status === "TODO") item.todo++
        if (task.status === "IN_PROGRESS") item.inProgress++
        if (task.status === "DONE") item.done++
    }

    return chartData
}
