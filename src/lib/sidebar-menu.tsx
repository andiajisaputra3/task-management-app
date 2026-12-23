import {
    LayoutDashboardIcon,
    ListIcon,
    ChartBarIcon,
    FolderIcon,
    UsersIcon,
} from "lucide-react"

export const navMain = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboardIcon,
    },
    {
        title: "Lifecycle",
        url: "/dashboard/tasks",
        icon: ListIcon,
    },
    {
        title: "Analytics",
        url: "/dashboard/analytics",
        icon: ChartBarIcon,
    },
    {
        title: "Projects",
        url: "/dashboard/projects",
        icon: FolderIcon,
    },
    {
        title: "Team",
        url: "/dashboard/team",
        icon: UsersIcon,
    },
]