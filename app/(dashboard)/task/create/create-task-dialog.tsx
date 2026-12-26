"use client"

import { CreateDialog } from "@/components/create-dialog"
import { CreateForm } from "./create-form"

export function CreateTaskDialog() {
    return (
        <div>
            <CreateDialog>
                {({ onClose }) => (
                    <CreateForm onClose={onClose} />
                )}
            </CreateDialog>
        </div>
    )
}