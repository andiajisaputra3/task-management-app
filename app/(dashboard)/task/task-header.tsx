import { CreateTaskDialog } from './create/create-task-dialog'

export function TaskHeader() {
    return (
        <div className="space-y-4 md:space-y-0 md:flex md:flex-row items-center md:justify-between">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    My Tasks
                </h1>
                <p className="text-muted-foreground">
                    Manage and organize your daily tasks.
                </p>
            </div>

            <div>
                <CreateTaskDialog />
            </div>
        </div>
    )
}
