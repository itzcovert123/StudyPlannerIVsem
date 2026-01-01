"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ExamCountdown() {
  const [daysLeft, setDaysLeft] = useState(0)
  const [hoursLeft, setHoursLeft] = useState(0)
  const [minutesLeft, setMinutesLeft] = useState(0)
  const [prevDays, setPrevDays] = useState(0)
  const [prevHours, setPrevHours] = useState(0)
  const [prevMinutes, setPrevMinutes] = useState(0)
  const [flipDays, setFlipDays] = useState(false)
  const [flipHours, setFlipHours] = useState(false)
  const [flipMinutes, setFlipMinutes] = useState(false)

  useEffect(() => {
    const updateCountdown = () => {
      const examDate = new Date(2025, 4, 15, 9, 0, 0)
      const now = new Date()
      const diff = examDate.getTime() - now.getTime()

      if (diff > 0) {
        const newDays = Math.floor(diff / (1000 * 3600 * 24))
        const newHours = Math.floor((diff / (1000 * 3600)) % 24)
        const newMinutes = Math.floor((diff / 1000 / 60) % 60)

        if (newDays !== daysLeft) {
          setFlipDays(true)
          setTimeout(() => setFlipDays(false), 600)
        }
        if (newHours !== hoursLeft) {
          setFlipHours(true)
          setTimeout(() => setFlipHours(false), 600)
        }
        if (newMinutes !== minutesLeft) {
          setFlipMinutes(true)
          setTimeout(() => setFlipMinutes(false), 600)
        }

        setPrevDays(daysLeft)
        setPrevHours(hoursLeft)
        setPrevMinutes(minutesLeft)
        setDaysLeft(newDays)
        setHoursLeft(newHours)
        setMinutesLeft(newMinutes)
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 60000)

    return () => clearInterval(interval)
  }, [daysLeft, hoursLeft, minutesLeft])

  return (
    <Card className="h-full bg-card border-border hover:border-primary/50 transition-all duration-300 animate-slide-up-sm">
      <CardHeader>
        <CardTitle className="text-foreground">Exam Countdown</CardTitle>
        <CardDescription>Time until final exams</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-muted/40 rounded-lg p-4 text-center border border-border/50 hover:bg-muted/60 transition-all duration-200 perspective">
            <div
              className={`text-3xl font-bold text-primary transition-transform duration-300 ${flipDays ? "animate-flip-y" : ""}`}
            >
              {daysLeft}
            </div>
            <div className="text-xs font-medium text-muted-foreground mt-1 uppercase tracking-wider">Days</div>
          </div>
          <div className="bg-muted/40 rounded-lg p-4 text-center border border-border/50 hover:bg-muted/60 transition-all duration-200 perspective">
            <div
              className={`text-3xl font-bold text-secondary transition-transform duration-300 ${flipHours ? "animate-flip-y" : ""}`}
            >
              {hoursLeft}
            </div>
            <div className="text-xs font-medium text-muted-foreground mt-1 uppercase tracking-wider">Hours</div>
          </div>
          <div className="bg-muted/40 rounded-lg p-4 text-center border border-border/50 hover:bg-muted/60 transition-all duration-200 perspective">
            <div
              className={`text-3xl font-bold text-accent transition-transform duration-300 ${flipMinutes ? "animate-flip-y" : ""}`}
            >
              {minutesLeft}
            </div>
            <div className="text-xs font-medium text-muted-foreground mt-1 uppercase tracking-wider">Minutes</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
