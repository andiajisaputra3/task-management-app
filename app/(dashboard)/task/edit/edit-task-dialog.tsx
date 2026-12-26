"use client"

import { EditDialog } from "@/components/edit-dialog"
import EditForm from "./edit-form"
import { Task } from "@/generated/prisma/client"

type EditTaskDialogProps = {
    task: Task
}

export function EditTaskDialog({ task }: EditTaskDialogProps) {
    return (
        <div>
            <EditDialog>
                {({ onClose }) => (
                    <EditForm task={task} onClose={onClose} />
                )}
            </EditDialog>
        </div>
    )
}