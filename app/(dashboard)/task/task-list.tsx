
"use client"

import { useEffect, useMemo, useState } from "react"
import type { Task, TaskPriority } from "@/generated/prisma/client"

import { EditTaskDialog } from "./edit/edit-task-dialog"
import { DeleteTaskDialog } from "./delete/delete-task-dialog"
import { UpdateStatus } from "./update-status/update-status"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

type TaskListProps = {
    tasks: Task[]
}

type SortOption = "newest" | "oldest" | "deadline" | "priority"

const priorityOrder: Record<TaskPriority, number> = {
    HIGH: 3,
    MEDIUM: 2,
    LOW: 1,
}

export default function TaskList({ tasks }: TaskListProps) {
    const [search, setSearch] = useState("")
    const [statusFilter, setStatusFilter] = useState("ALL")
    const [priorityFilter, setPriorityFilter] = useState("ALL")
    const [sortBy, setSortBy] = useState<SortOption>("newest")
    const [debouncedSearch, setDebouncedSearch] = useState("")

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(search)
        }, 400)

        return () => clearTimeout(timeout)
    }, [search])

    const filteredTasks = useMemo(() => {
        const result = tasks.filter((task) => {
            const matchesSearch = task.title.toLowerCase().includes(debouncedSearch.trim().toLowerCase())

            const matchesStatus = statusFilter === "ALL" || task.status === statusFilter

            const matchesPriority = priorityFilter === "ALL" || task.priority === priorityFilter

            return matchesSearch && matchesStatus && matchesPriority
        })

        return result.sort((a, b) => {
            switch (sortBy) {
                case "oldest":
                    return a.createdAt.getTime() - b.createdAt.getTime()

                case "deadline":
                    if (!a.dueDate) return 1
                    if (!b.dueDate) return -1
                    return a.dueDate.getTime() - b.dueDate.getTime()

                case "priority":
                    return priorityOrder[b.priority] - priorityOrder[a.priority]

                case "newest":
                default:
                    return b.createdAt.getTime() - a.createdAt.getTime()
            }
        })
    }, [tasks, debouncedSearch, statusFilter, priorityFilter, sortBy])

    const hasActiveFilters =
        search !== "" ||
        statusFilter !== "ALL" ||
        priorityFilter !== "ALL" ||
        sortBy !== "newest"

    function resetFilters() {
        setSearch("")
        setStatusFilter("ALL")
        setPriorityFilter("ALL")
        setSortBy("newest")
    }

    function formatDate(date: Date | null) {
        if (!date) return "No deadline"

        return new Date(date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
    }

    return (
        <div className="space-y-5">
            <div className="space-y-4">
                <div className="relative">
                    <Input
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="h-10 w-full"
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <Select
                        value={statusFilter}
                        onValueChange={(value) => setStatusFilter(value ?? "ALL")}
                    >
                        <SelectTrigger className="h-10 w-full">
                            <SelectValue placeholder="All statuses" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All statuses</SelectItem>
                            <SelectItem value="TODO">To Do</SelectItem>
                            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                            <SelectItem value="DONE">Done</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={priorityFilter}
                        onValueChange={(value) => setPriorityFilter(value ?? "ALL")}
                    >
                        <SelectTrigger className="h-10 w-full">
                            <SelectValue placeholder="All priorities" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All priorities</SelectItem>
                            <SelectItem value="LOW">Low</SelectItem>
                            <SelectItem value="MEDIUM">Medium</SelectItem>
                            <SelectItem value="HIGH">High</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={sortBy}
                        onValueChange={(value) => setSortBy(value as SortOption)}
                    >
                        <SelectTrigger className="h-10 w-full">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest first</SelectItem>
                            <SelectItem value="oldest">Oldest first</SelectItem>
                            <SelectItem value="deadline">Deadline</SelectItem>
                            <SelectItem value="priority">Highest priority</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex min-h-8 flex-wrap items-center justify-between gap-2 border-t pt-3">
                    <span className="text-sm text-muted-foreground">
                        Showing {filteredTasks.length} of {tasks.length} tasks
                    </span>

                    {hasActiveFilters && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={resetFilters}
                            className="h-8 px-2 text-muted-foreground hover:text-foreground"
                        >
                            Reset filters
                        </Button>
                    )}
                </div>
            </div>

            {tasks.length === 0 ? (
                <div className="rounded-xl border border-dashed p-10 text-center">
                    <h3 className="font-medium">No tasks yet</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Create your first task to get started.
                    </p>
                </div>
            ) : filteredTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed p-10 text-center">
                    <h3 className="font-medium">No tasks found</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Try changing your search or filters.
                    </p>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={resetFilters}
                    >
                        Clear filters
                    </Button>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {filteredTasks.map((task) => (
                        <div
                            key={task.id}
                            className="space-y-4 rounded-xl border p-5"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0 space-y-1">
                                    <h3 className="font-semibold break-words">
                                        {task.title}
                                    </h3>

                                    {task.description && (
                                        <p className="text-sm text-muted-foreground whitespace-pre-wrap break-words">
                                            {task.description}
                                        </p>
                                    )}
                                </div>

                                <span
                                    className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${task.status === "TODO"
                                        ? "bg-orange-100 text-orange-700"
                                        : task.status === "IN_PROGRESS"
                                            ? "bg-blue-100 text-blue-700"
                                            : "bg-green-100 text-green-700"
                                        }`}
                                >
                                    {task.status.replace("_", " ")}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 text-xs">
                                <span className="rounded-md border px-2 py-1">
                                    Priority: {task.priority}
                                </span>

                                <span className="text-muted-foreground">
                                    {formatDate(task.dueDate)}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <UpdateStatus
                                    key={`${task.id}-${task.status}`}
                                    taskId={task.id}
                                    status={task.status}
                                />
                                <EditTaskDialog task={task} />
                                <DeleteTaskDialog task={task} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
