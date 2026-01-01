"use client"

import { useEffect } from "react"
import { X } from "lucide-react"

interface SubjectDetailModalProps {
  subject: string
  onClose: () => void
}

export default function SubjectDetailModal({ subject, onClose }: SubjectDetailModalProps) {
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
        <div className="sticky top-0 bg-primary text-primary-foreground p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold">{subject}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors duration-200">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Teaching Scheme */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                1
              </span>
              Teaching Scheme (Hrs/Week)
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-muted/40 p-4 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground font-medium">Theory</p>
                <p className="text-2xl font-bold text-primary mt-2">3</p>
              </div>
              <div className="bg-muted/40 p-4 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground font-medium">Lab</p>
                <p className="text-2xl font-bold text-secondary mt-2">2</p>
              </div>
              <div className="bg-muted/40 p-4 rounded-lg border border-border/50">
                <p className="text-xs text-muted-foreground font-medium">Tutorial</p>
                <p className="text-2xl font-bold text-accent mt-2">1</p>
              </div>
            </div>
          </div>

          {/* Examination Scheme */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                2
              </span>
              Examination Scheme
            </h3>

            <div className="space-y-3">
              <div className="border-l-4 border-primary pl-4 py-2">
                <p className="font-semibold text-foreground">In-SEM Examination</p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                  <li>• Lab: 10 marks</li>
                  <li>• MSE (Oral): Varies</li>
                  <li>• MSE (Written): Varies</li>
                </ul>
              </div>

              <div className="border-l-4 border-secondary pl-4 py-2">
                <p className="font-semibold text-foreground">End SEM Examination</p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                  <li>• ESE (Practical): Varies</li>
                  <li>• ESE (Written): Written exam</li>
                  <li>• ESE (Oral/Viva): Comprehensive Viva Voce</li>
                </ul>
              </div>

              <div className="border-l-4 border-accent pl-4 py-2">
                <p className="font-semibold text-foreground">Other Assessments</p>
                <ul className="text-xs text-muted-foreground mt-2 space-y-1">
                  <li>• Group Discussion / Presentation</li>
                  <li>• Home Assignment</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-muted/40 p-6 rounded-lg border border-border/50">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                3
              </span>
              Summary Data
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground text-xs font-medium">Total Credits</p>
                <p className="text-xl font-bold text-primary mt-1">3</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium">Total Marks</p>
                <p className="text-xl font-bold text-secondary mt-1">100</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
