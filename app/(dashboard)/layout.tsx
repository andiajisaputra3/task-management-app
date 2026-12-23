import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import {
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar"

import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/components/theme-provider"

import { getCurrentUser } from "@/lib/get-current-user"
import { Suspense } from "react"

async function DashboardContent({
    children,
}: {
    children: React.ReactNode
}) {
    const user = await getCurrentUser()

    return (
        <>
            <AppSidebar variant="inset" user={user} />

            <SidebarInset>
                <SiteHeader />

                <div className="flex flex-1 flex-col">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        {children}
                    </div>
                </div>
            </SidebarInset>
        </>
    )
}

export default function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div suppressHydrationWarning>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <TooltipProvider>
                    <SidebarProvider
                        style={{
                            "--sidebar-width": "calc(var(--spacing) * 72)",
                            "--header-height": "calc(var(--spacing) * 12)",
                        } as React.CSSProperties}
                    >
                        <Suspense fallback={<div className="flex-1" />}>
                            <DashboardContent>
                                {children}
                            </DashboardContent>
                        </Suspense>
                    </SidebarProvider>
                </TooltipProvider>
            </ThemeProvider>
        </div>
    )
}