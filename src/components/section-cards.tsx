import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  CheckCircle2,
  Circle,
  Clock,
  ListTodo,
  TrendingUp,
} from "lucide-react"
import { getTaskStatistics } from "../../app/(dashboard)/dashboard/statistics"

export async function SectionCards() {
  const stats = await getTaskStatistics()

  const cards = [
    {
      title: "Total Tasks",
      value: stats.total,
      description: "All your tasks",
      icon: ListTodo,
    },
    {
      title: "To Do",
      value: stats.todo,
      description: "Tasks waiting to start",
      icon: Circle,
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      description: "Tasks currently in progress",
      icon: Clock,
    },
    {
      title: "Completed",
      value: stats.done,
      description: "Tasks successfully completed",
      icon: CheckCircle2,
    },
    {
      title: "Completion Rate",
      value: `${stats.completionRate}%`,
      description: "Percentage of completed tasks",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="grid gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:px-6">
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>

              <Icon className="size-4 text-muted-foreground" />
            </CardHeader>

            <CardContent>
              <div className="text-2xl font-bold">
                {card.value}
              </div>

              <p className="text-xs text-muted-foreground">
                {card.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}