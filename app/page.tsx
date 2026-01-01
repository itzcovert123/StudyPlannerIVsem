"use client"

import { useState } from "react"
import DashboardHeader from "@/components/dashboard-header"
import SemesterDetails from "@/components/semester-details"
import ExamCountdown from "@/components/exam-countdown"
import MotivationalQuote from "@/components/motivational-quote"
import FocusTimer from "@/components/focus-timer"
import StudyStatistics from "@/components/study-statistics"
import TodoList from "@/components/todo-list"

export default function Home() {
  const [stats, setStats] = useState({ daily: 0, weekly: 0 })
  const [timerKey, setTimerKey] = useState(0)

  const handleFocusComplete = (minutes: number) => {
    setStats((prev) => ({
      daily: prev.daily + minutes,
      weekly: prev.weekly + minutes,
    }))
    setTimerKey((prev) => prev + 1)
  }

  return (
    <main className="min-h-screen bg-background dark">
      <DashboardHeader />
      <MotivationalQuote />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <SemesterDetails />
          <ExamCountdown />
        </div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <TodoList />
          </div>
          <FocusTimer key={timerKey} onFocusComplete={handleFocusComplete} />
        </div>

        {/* Bottom Row */}
        <StudyStatistics stats={stats} />
      </div>
    </main>
  )
}
