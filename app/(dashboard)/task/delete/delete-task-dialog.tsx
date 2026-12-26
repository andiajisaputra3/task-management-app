
"use client"

import { useState, useTransition } from "react"
import type { Task } from "@/generated/prisma/client"
import { deleteTask } from "./action"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import { Trash2 } from "lucide-react"

type DeleteTaskDialogProps = {
    task: Task
}

export function DeleteTaskDialog({ task }: DeleteTaskDialogProps) {
    const [open, setOpen] = useState(false)
    const [pending, startTransition] = useTransition()

    function handleDelete(formData: FormData) {
        startTransition(async () => {
            const result = await deleteTask(
                { error: "", success: false },
                formData
            )

            if (result.success) {
                toast.success("Task berhasil dihapus")
                setOpen(false)
            }

            if (result.error) {
                toast.error(result.error)
            }
        })
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger
                render={
                    <Button
                        variant="destructive"
                        size="sm"
                    />
                }
            >
                <Trash2 className="size-4" />
                Delete
            </AlertDialogTrigger>

            <AlertDialogContent>
                <form action={handleDelete}>
                    <input
                        type="hidden"
                        name="id"
                        value={task.id}
                    />

                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Delete Task?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            Are you sure you want to delete
                            <span className="font-semibold text-foreground">
                                {" "}{task.title}
                            </span>
                            ? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter className="mt-4">
                        <AlertDialogCancel
                            render={
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={pending}
                                />
                            }
                        >
                            Cancel
                        </AlertDialogCancel>

                        <Button
                            type="submit"
                            variant="destructive"
                            disabled={pending}
                        >
                            {pending ? "Deleting..." : "Delete Task"}
                        </Button>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
}
