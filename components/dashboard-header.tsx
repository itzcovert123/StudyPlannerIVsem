"use client"

import { useTheme } from "@/components/theme-provider"

export default function DashboardHeader() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-foreground">DeepThinks</h1>
            <p className="text-sm text-muted-foreground mt-1 font-medium">Your Personal Study Assistant</p>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={toggleTheme}
              className="relative p-3 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 hover:from-primary/20 hover:to-accent/20 border border-primary/30 hover:border-primary/60 transition-all duration-300 group"
              aria-label="Toggle theme"
            >
              <div className="animate-theme-toggle">
                {theme === "dark" ? (
                  <svg
                    className="w-5 h-5 text-primary group-hover:text-primary/80 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 text-accent group-hover:text-accent/80 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.536l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.121-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 0l-.707.707A1 1 0 005.05 6.464l.707-.707a1 1 0 011.414 0zM19 3a1 1 0 100-2h-1a1 1 0 100 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </button>
            <div className="text-right animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <p className="text-sm text-muted-foreground font-medium">{currentDate}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
