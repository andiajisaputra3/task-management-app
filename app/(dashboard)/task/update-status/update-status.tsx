"use client"

import { TaskStatus } from "@/generated/prisma/enums"
import { useState, useTransition } from "react"
import { updateStatus } from "./action"
import { toast } from "sonner"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"

type UpdateStatusProps = {
    taskId: string
    status: TaskStatus
}

const statusOptions = [
    { value: "TODO", label: "Todo" },
    { value: "IN_PROGRESS", label: "In Progress" },
    { value: "DONE", label: "Done" },
] as const

export function UpdateStatus({ taskId, status: initialStatus }: UpdateStatusProps) {
    const [status, setStatus] = useState<TaskStatus>(initialStatus)
    const [isPending, startTransition] = useTransition()

    function formatStatus(status: TaskStatus) {
        return status
            .toLowerCase()
            .replaceAll("_", " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())
    }

    function handleStatusChange(value: string | null) {
        if (value === null) return

        const newStatus = value as TaskStatus

        if (newStatus === status) return

        startTransition(async () => {
            const result = await updateStatus({
                id: taskId,
                status: newStatus
            });

            if (result.error) {
                toast.error(result.error)
                return
            }

            setStatus(newStatus)
            toast.success("Status task berhasil diperbarui.")
        })
    }

    return (
        <Select
            value={status}
            onValueChange={handleStatusChange}
            disabled={isPending}
        >
            <SelectTrigger className="w-full max-w-32">
                <SelectValue placeholder="Pilih status">
                    {formatStatus(status)}
                </SelectValue>
            </SelectTrigger>

            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Select Status</SelectLabel>
                    {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
