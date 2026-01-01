"use client"

import { useEffect } from "react"
import { X } from "lucide-react"

interface Subject {
  name: string
  credits: number
  theory: number
  lab: number
  tutorial: number
  totalMarks: number
}

interface SubjectDetailModalProps {
  subject: Subject
  onClose: () => void
}

export default function SubjectDetailModal({
  subject,
  onClose,
}: SubjectDetailModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-card rounded-xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto animate-scale-in-sm border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-primary text-primary-foreground p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold">{subject.name}</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors duration-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Teaching Scheme */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Teaching Scheme (Hrs/Week)
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-muted/40 p-4 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground">Theory</p>
                <p className="text-2xl font-bold text-primary">
                  {subject.theory}
                </p>
              </div>

              <div className="bg-muted/40 p-4 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground">Lab</p>
                <p className="text-2xl font-bold text-secondary">
                  {subject.lab}
                </p>
              </div>

              <div className="bg-muted/40 p-4 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground">Tutorial</p>
                <p className="text-2xl font-bold text-accent">
                  {subject.tutorial}
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-muted/40 p-6 rounded-lg border border-border/50">
            <h3 className="font-semibold text-foreground mb-3">
              Summary
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Credits</p>
                <p className="text-xl font-bold text-primary">
                  {subject.credits}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Total Marks</p>
                <p className="text-xl font-bold text-secondary">
                  {subject.totalMarks}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
