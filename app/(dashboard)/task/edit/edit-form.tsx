"use client"

import { Task } from "@/generated/prisma/client"
import { useActionState, useEffect, useRef, useState } from "react"
import { updateTask } from "./action"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type EditTaskForm = {
    task: Task
    onClose: () => void
}

const itemsPriority = [
    { label: "Select a priority", value: null },
    { label: "Low", value: "LOW" },
    { label: "Medium", value: "MEDIUM" },
    { label: "High", value: "HIGH" },
]

export default function EditForm({ task, onClose }: EditTaskForm) {
    const [state, formAction, pending] = useActionState(
        updateTask,
        {
            error: "",
            success: false
        }
    );

    const [priority, setPriority] = useState(task.priority ?? "MEDIUM")

    const processed = useRef(false);

    useEffect(() => {
        if (processed.current) return

        if (state.success) {
            processed.current = true

            toast.success("Task berhasil di update")
            onClose()
        }

        if (state.error) {
            processed.current = true

            toast.error(state.error)
        }

    }, [state, onClose])

    return (
        <form action={formAction} className="space-y-4">
            <input
                type="hidden"
                name="id"
                value={task.id}
            />

            <div className="space-y-2">
                <Label htmlFor="title">Task Title</Label>
                <Input
                    id="title"
                    name="title"
                    placeholder="What needs to be done?"
                    defaultValue={task.title ?? ""}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe your task..."
                    rows={4}
                    className="h-36"
                    defaultValue={task.description ?? ""}
                />
            </div>

            <div className="space-y-2 w-full">
                <Label htmlFor="priority">Priority</Label>
                <Select
                    name="priority"
                    items={itemsPriority}
                    value={priority}
                    onValueChange={(value) => setPriority(value as typeof task.priority)}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Priority</SelectLabel>
                            {itemsPriority.filter((item) => item.value !== null).map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    defaultValue={
                        task.dueDate ? new Date(task.dueDate).toISOString().split("T")[0] : ""
                    }
                />
            </div>

            {state?.error && (
                <p className="text-sm text-destructive">
                    {state.error}
                </p>
            )}

            <Button type="submit" disabled={pending} className="w-full">
                {pending ? "Updating..." : "Update Task"}
            </Button>

            <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={onClose}
                disabled={pending}
            >
                Close
            </Button>
        </form>
    )
}
