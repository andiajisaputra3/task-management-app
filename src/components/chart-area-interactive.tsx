
"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type ChartData = {
  date: string
  todo: number
  inProgress: number
  done: number
}

type ChartAreaInteractiveProps = {
  data: ChartData[]
}

const chartConfig = {
  todo: {
    label: "To Do",
    color: "var(--chart-1)",
  },
  inProgress: {
    label: "In Progress",
    color: "var(--chart-2)",
  },
  done: {
    label: "Done",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive({
  data,
}: ChartAreaInteractiveProps) {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState("90d")

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  const filteredData = React.useMemo(() => {
    const referenceDate = new Date()
    referenceDate.setUTCHours(0, 0, 0, 0)

    let daysToSubtract = 90

    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }

    const startDate = new Date(referenceDate)
    startDate.setUTCDate(
      startDate.getUTCDate() - (daysToSubtract - 1)
    )

    return data.filter((item) => {
      return new Date(`${item.date}T00:00:00.000Z`) >= startDate
    })
  }, [data, timeRange])

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Task Activity</CardTitle>

        <CardDescription>
          Tasks created by status
        </CardDescription>

        <CardAction>
          <ToggleGroup
            multiple={false}
            value={[timeRange]}
            onValueChange={(value) => {
              setTimeRange(value[0] ?? "90d")
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">
              Last 3 months
            </ToggleGroupItem>

            <ToggleGroupItem value="30d">
              Last 30 days
            </ToggleGroupItem>

            <ToggleGroupItem value="7d">
              Last 7 days
            </ToggleGroupItem>
          </ToggleGroup>

          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value !== null) {
                setTimeRange(value)
              }
            }}
          >
            <SelectTrigger
              className="flex w-40 @[767px]/card:hidden"
              size="sm"
              aria-label="Select time range"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>

            <SelectContent className="rounded-xl">
              <SelectItem value="90d">
                Last 3 months
              </SelectItem>

              <SelectItem value="30d">
                Last 30 days
              </SelectItem>

              <SelectItem value="7d">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >

          <AreaChart
            data={filteredData}
            margin={{
              top: 10,
              right: 12,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="fillTodo" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-todo)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-todo)" stopOpacity={0.05} />
              </linearGradient>

              <linearGradient id="fillInProgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-inProgress)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-inProgress)" stopOpacity={0.05} />
              </linearGradient>

              <linearGradient id="fillDone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-done)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-done)" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              minTickGap={32}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) =>
                new Date(`${value}T00:00:00.000Z`).toLocaleDateString("id-ID", {
                  month: "short",
                  day: "numeric",
                  timeZone: "UTC",
                })
              }
            />

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) =>
                    new Date(`${value}T00:00:00.000Z`).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    })
                  }
                  indicator="dot"
                />
              }
            />

            <Area
              dataKey="todo"
              type="monotone"
              fill="url(#fillTodo)"
              stroke="var(--color-todo)"
              strokeWidth={2}
              stackId="a"
            />

            <Area
              dataKey="inProgress"
              type="monotone"
              fill="url(#fillInProgress)"
              stroke="var(--color-inProgress)"
              strokeWidth={2}
              stackId="a"
            />

            <Area
              dataKey="done"
              type="monotone"
              fill="url(#fillDone)"
              stroke="var(--color-done)"
              strokeWidth={2}
              stackId="a"
            />
          </AreaChart>

        </ChartContainer>
      </CardContent>
    </Card>
  )
}
