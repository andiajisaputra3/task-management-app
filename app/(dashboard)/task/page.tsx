
import { getCurrentUser } from "@/lib/get-current-user";
import prisma from "@/lib/prisma";
import { Suspense } from "react";
import { connection } from "next/server";
import { TaskHeader } from "./task-header";
import TaskList from "./task-list";

async function TasksData() {
    await connection();

    const user = await getCurrentUser();

    const tasks = await prisma.task.findMany({
        where: {
            userId: user.id,
        },
        orderBy: {
            createdAt: "desc",
        }
    })

    return (
        <div className="space-y-6 p-6">
            <TaskHeader />

            <TaskList tasks={tasks} />
        </div>
    )
}

export default function TasksPage() {
    return (
        <Suspense fallback={<div className="p-6 flex items-center justify-center">Loading tasks...</div>}>
            <TasksData />
        </Suspense>
    );
}
