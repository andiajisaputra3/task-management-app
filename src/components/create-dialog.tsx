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
import { PlusCircle } from "lucide-react"

type CreateDialogProps = {
    children: (props: { onClose: () => void }) => React.ReactNode
}

export function CreateDialog({ children }: CreateDialogProps) {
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
                <Button className="w-full">
                    <PlusCircle className="mr-1.5" />
                    Create
                </Button>
            } />

            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Create Task</DrawerTitle>
                    <DrawerDescription>
                        Create your new task.
                    </DrawerDescription>
                </DrawerHeader>

                <div className="flex-1 scroll-fade overflow-y-auto p-4">
                    {children({ onClose: handleClose })}
                </div>
            </DrawerContent>
        </Drawer>
    )
}