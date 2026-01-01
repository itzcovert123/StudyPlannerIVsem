"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import SubjectDetailModal from "./subject-detail-modal"

interface Subject {
  name: string
  credits: number
}

const mockSemester = {
  name: "IV VIT SY",
  startDate: "2025-01-05",
  endDate: "2025-05-04",
  subjects: [
    { name: "Object Oriented Programming", credits: 4 },
    { name: "Database Management System", credits: 3 },
    { name: "Software management & Project Management", credits: 3 },
    { name: "MDM", credits: 3 },
    { name: "Automata Theory", credits: 2 },
    { name: "EDI", credits: 2 },
    { name: "HSS", credits: 2 },
    { name: "Design Thinking", credits:1 },
    { name: "Reasoning and Aptitude", credits: 1 },
  ],
}

export default function SemesterDetails() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)

  const totalCredits = mockSemester.subjects.reduce((sum, subject) => sum + subject.credits, 0)
  const daysElapsed = Math.floor(
    (new Date().getTime() - new Date(mockSemester.startDate).getTime()) / (1000 * 3600 * 24),
  )

  return (
    <>
      <Card className="h-full bg-card border-border hover:border-primary/50 transition-all duration-300 animate-slide-up-sm">
        <CardHeader>
          <CardTitle className="text-foreground">{mockSemester.name}</CardTitle>
          <CardDescription>Jan 05 -  May 04 · {daysElapsed} days elapsed</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {mockSemester.subjects.map((subject, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSelectedSubject(subject.name)
                  setShowModal(true)
                }}
                className="flex justify-between items-center p-3 bg-muted/40 hover:bg-muted/60 rounded-lg border border-border/50 hover:border-primary/30 cursor-pointer transition-all duration-200"
              >
                <span className="text-sm font-medium text-foreground">{subject.name}</span>
                <Badge className="bg-primary text-primary-foreground text-xs">{subject.credits} credits</Badge>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Total Credits</span>
              <span className="text-2xl font-bold text-primary">{totalCredits}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {showModal && selectedSubject && (
        <SubjectDetailModal subject={selectedSubject} onClose={() => setShowModal(false)} />
      )}
    </>
  )
}
