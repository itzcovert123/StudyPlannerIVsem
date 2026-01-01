"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface FocusTimerProps {
  onFocusComplete?: (minutes: number) => void
}

export default function FocusTimer({ onFocusComplete }: FocusTimerProps) {
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false)
            setSessionsCompleted((prev) => prev + 1)
            onFocusComplete?.(25)
            playNotification()
          } else {
            setMinutes((prev) => prev - 1)
            setSeconds(59)
          }
        } else {
          setSeconds((prev) => prev - 1)
        }
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isActive, minutes, seconds, onFocusComplete])

  const playNotification = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 800
    oscillator.type = "sine"

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setMinutes(25)
    setSeconds(0)
  }

  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`

  return (
    <Card className="h-full bg-card border-border hover:border-primary/50 transition-all duration-300 animate-slide-up-sm">
      <CardHeader>
        <CardTitle className="text-foreground">Focus Timer</CardTitle>
        <CardDescription>Pomodoro technique</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="inline-block p-6 rounded-lg bg-muted/40 border border-border/50">
            <div className="text-5xl font-bold text-primary font-mono tracking-wider">{formattedTime}</div>
          </div>
          <div className="text-xs font-medium text-muted-foreground mt-3 uppercase tracking-widest">
            {sessionsCompleted} sessions completed
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={toggleTimer}
            className={`flex-1 font-semibold text-sm py-5 rounded-lg transition-all duration-200 ${
              isActive
                ? "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                : "bg-primary hover:bg-primary/90 text-primary-foreground"
            }`}
          >
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button
            onClick={resetTimer}
            className="flex-1 font-semibold text-sm py-5 rounded-lg bg-muted hover:bg-muted/80 text-foreground transition-all duration-200"
          >
            Reset
          </Button>
        </div>

        <div className="pt-4 border-t border-border space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Quick Presets</p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              onClick={() => {
                setIsActive(false)
                setMinutes(25)
                setSeconds(0)
              }}
              size="sm"
              className="font-semibold text-xs bg-primary/20 hover:bg-primary/30 text-primary transition-all duration-200"
            >
              25 min
            </Button>
            <Button
              onClick={() => {
                setIsActive(false)
                setMinutes(15)
                setSeconds(0)
              }}
              size="sm"
              className="font-semibold text-xs bg-secondary/20 hover:bg-secondary/30 text-secondary transition-all duration-200"
            >
              15 min
            </Button>
            <Button
              onClick={() => {
                setIsActive(false)
                setMinutes(5)
                setSeconds(0)
              }}
              size="sm"
              className="font-semibold text-xs bg-accent/20 hover:bg-accent/30 text-accent transition-all duration-200"
            >
              5 min
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
