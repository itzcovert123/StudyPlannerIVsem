"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { TrendingUp, Clock } from "lucide-react"

interface StudyStatisticsProps {
  stats: {
    daily: number
    weekly: number
  }
}

const mockWeeklyData = [
  { day: "Mon", focus: 120 },
  { day: "Tue", focus: 150 },
  { day: "Wed", focus: 140 },
  { day: "Thu", focus: 170 },
  { day: "Fri", focus: 130 },
  { day: "Sat", focus: 80 },
  { day: "Sun", focus: 100 },
]

export default function StudyStatistics({ stats }: StudyStatisticsProps) {
  const weeklyChartData = mockWeeklyData.map((d) => ({
    ...d,
    focus: d.focus + stats.daily,
  }))

  const hours = Math.floor(stats.weekly / 60)
  const minutes = stats.weekly % 60

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up-sm">
        <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-foreground">Today's Focus Time</CardTitle>
                <CardDescription>Time spent in focused sessions</CardDescription>
              </div>
              <Clock className="w-6 h-6 text-primary opacity-30" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">
              {Math.floor(stats.daily / 60)}
              <span className="text-lg ml-1">m</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{stats.daily} minutes of focused study</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-secondary/50 transition-all duration-300">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-foreground">This Week's Total</CardTitle>
                <CardDescription>Cumulative study time</CardDescription>
              </div>
              <TrendingUp className="w-6 h-6 text-secondary opacity-30" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-secondary">
              {hours}
              <span className="text-lg ml-1">h</span> {minutes}
              <span className="text-lg ml-1">m</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{stats.weekly} minutes total</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 animate-slide-up-sm">
        <CardHeader>
          <CardTitle className="text-foreground text-lg">Weekly Focus Chart</CardTitle>
          <CardDescription>Daily focus time throughout the week</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={weeklyChartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
              <XAxis
                dataKey="day"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: "14px", fontWeight: 500 }}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: "14px" }}
                label={{ value: "Minutes", angle: -90, position: "insideLeft", offset: 10 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "2px solid var(--color-primary)",
                  borderRadius: "8px",
                  padding: "12px",
                }}
                formatter={(value) => [`${value} min`, "Focus Time"]}
                labelStyle={{ color: "var(--color-foreground)", fontWeight: "bold" }}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="square" />
              <Bar
                dataKey="focus"
                fill="var(--color-primary)"
                name="Focus Time (minutes)"
                radius={[8, 8, 0, 0]}
                isAnimationActive={true}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="bg-card border-border hover:border-secondary/50 transition-all duration-300 animate-slide-up-sm">
        <CardHeader>
          <CardTitle className="text-foreground text-lg">Study Trend</CardTitle>
          <CardDescription>Your focus time progression throughout the week</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={weeklyChartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
              <XAxis
                dataKey="day"
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: "14px", fontWeight: 500 }}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                style={{ fontSize: "14px" }}
                label={{ value: "Minutes", angle: -90, position: "insideLeft", offset: 10 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "2px solid var(--color-secondary)",
                  borderRadius: "8px",
                  padding: "12px",
                }}
                formatter={(value) => [`${value} min`, "Focus Time"]}
                labelStyle={{ color: "var(--color-foreground)", fontWeight: "bold" }}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <Line
                type="monotone"
                dataKey="focus"
                stroke="var(--color-secondary)"
                strokeWidth={4}
                dot={{ fill: "var(--color-secondary)", r: 6, strokeWidth: 2 }}
                activeDot={{ r: 8 }}
                name="Focus Time (minutes)"
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
