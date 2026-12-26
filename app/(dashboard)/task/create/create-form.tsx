"use client"

import { useActionState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createTask } from "./action"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"

type CreateTaskFormProps = {
    onClose: () => void
}

const itemsPriority = [
    { label: "Select a priority", value: null },
    { label: "Low", value: "LOW" },
    { label: "Medium", value: "MEDIUM" },
    { label: "High", value: "HIGH" },
]

export function CreateForm({ onClose }: CreateTaskFormProps) {
    const [state, formAction, pending] = useActionState(
        createTask,
        {
            error: "",
            success: false
        }
    )

    const processed = useRef(false)

    useEffect(() => {
        if (processed.current) return

        if (state.success) {
            processed.current = true

            toast.success("Task berhasil dibuat!")
            onClose()
        }

        if (state.error) {
            processed.current = true

            toast.error(state.error)
        }
    }, [state, onClose])

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">Task Title</Label>
                <Input
                    id="title"
                    name="title"
                    placeholder="What needs to be done?"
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
                />
            </div>

            <div className="space-y-2 w-full">
                <Label htmlFor="priority">Priority</Label>
                <Select name="priority" items={itemsPriority} defaultValue="MEDIUM">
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
                />
            </div>

            {state?.error && (
                <p className="text-sm text-destructive">
                    {state.error}
                </p>
            )}

            <Button type="submit" disabled={pending} className="w-full">
                {pending ? "Creating..." : "Create Task"}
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