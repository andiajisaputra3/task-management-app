"use client"

import type { Task } from '@/generated/prisma/client';
import { EditTaskDialog } from './edit/edit-task-dialog';
import { DeleteTaskDialog } from './delete/delete-task-dialog';

type TaskListProps = {
    tasks: Task[]
}

export default function TaskList({ tasks }: TaskListProps) {
    return (
        <div className="space-y-4">
            <div className="flex items-center">
                <span className="text-sm text-muted-foreground">
                    {tasks.length} tasks
                </span>
            </div>

            {tasks.length === 0 ? (
                <div className="rounded-xl border border-dashed p-10 text-center">
                    <h3 className="font-medium">
                        No tasks yet
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Create your first task to get started.
                    </p>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {tasks.map((task) => {
                        const dataDate = task.dueDate;

                        const date = dataDate ? new Date(dataDate).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        }) : "No deadline"

                        return (
                            <div
                                key={task.id}
                                className="rounded-xl border p-5 space-y-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="space-y-1">
                                        <h3 className="font-semibold">
                                            {task.title}
                                        </h3>

                                        {task.description && (
                                            <p className="text-sm text-muted-foreground">
                                                {task.description}
                                            </p>
                                        )}
                                    </div>

                                    <span className="rounded-md bg-muted px-2 py-1 text-xs whitespace-nowrap">
                                        {task.status.replace("_", " ")}
                                    </span>
                                </div>

                                <div className="space-y-4 flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div className="flex flex-wrap items-center gap-3 text-xs">
                                        <span className="rounded-md border px-2 py-1">
                                            Priority: {task.priority}
                                        </span>

                                        <span className="text-muted-foreground">
                                            {date}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <EditTaskDialog task={task} />
                                        <DeleteTaskDialog task={task} />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
