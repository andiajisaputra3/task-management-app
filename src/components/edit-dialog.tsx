
"use client"

import * as React from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import {
    Drawer,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { Pencil } from "lucide-react"

type EditDialogProps = {
    children: (props: { onClose: () => void }) => React.ReactNode
}

export function EditDialog({ children }: EditDialogProps) {
    const [open, setOpen] = React.useState(false)
    const isMobile = useIsMobile()

    const handleClose = () => {
        setOpen(false)
    }

    return (
        <Drawer
            open={open}
            onOpenChange={setOpen}
            showSwipeHandle={isMobile}
            swipeDirection={isMobile ? "down" : "right"}
        >
            <DrawerTrigger render={
                <Button variant="outline" size="sm">
                    <Pencil className="mr-1.5 size-4" />
                    Edit
                </Button>
            } />

            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Edit Task</DrawerTitle>
                    <DrawerDescription>
                        Update your task details.
                    </DrawerDescription>
                </DrawerHeader>

                <div className="flex-1 scroll-fade overflow-y-auto p-4">
                    {children({ onClose: handleClose })}
                </div>
            </DrawerContent>
        </Drawer>
    )
}
