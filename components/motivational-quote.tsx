"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

const quotes = [
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Your education is a dress rehearsal for a life that is yours to lead.",
    author: "Nora Ephron",
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
  {
    text: "Excellence is not a skill, it's an attitude.",
    author: "Ralph Marston",
  },
  {
    text: "Great things never come from comfort zones.",
    author: "Unknown",
  },
  {
    text: "You don't have to see the whole staircase, just take the first step.",
    author: "Martin Luther King Jr.",
  },
  {
    text: "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice.",
    author: "Brian Herbert",
  },
]

export default function MotivationalQuote() {
  const [quote, setQuote] = useState(quotes[0])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const randomIndex = Math.floor(Math.random() * quotes.length)
    setQuote(quotes[randomIndex])
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-slide-up-sm">
      <Card className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
        <CardContent className="py-8 px-8">
          <div className="flex items-start gap-4">
            <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-1 animate-pulse-subtle" />
            <blockquote className="space-y-3 flex-1">
              <p className="text-lg font-medium text-foreground leading-relaxed">"{quote.text}"</p>
              <p className="text-sm font-medium text-primary">— {quote.author}</p>
            </blockquote>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
