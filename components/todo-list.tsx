"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2, Plus, Edit2, CheckCircle2 } from "lucide-react"

interface Todo {
  id: string
  text: string
  completed: boolean
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", text: "Review Chapter 5 - Data Structures", completed: false },
    { id: "2", text: "Complete Web Dev assignment", completed: true },
    { id: "3", text: "Study SQL joins and optimization", completed: false },
    { id: "4", text: "Practice coding problems", completed: false },
  ])
  const [input, setInput] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editText, setEditText] = useState("")

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now().toString(), text: input, completed: false }])
      setInput("")
    }
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const startEdit = (id: string, text: string) => {
    setEditingId(id)
    setEditText(text)
  }

  const saveEdit = (id: string) => {
    if (editText.trim()) {
      setTodos(todos.map((todo) => (todo.id === id ? { ...todo, text: editText } : todo)))
      setEditingId(null)
      setEditText("")
    }
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <Card className="h-full bg-card border-border hover:border-primary/50 transition-all duration-300 animate-slide-up-sm">
      <CardHeader>
        <CardTitle className="text-foreground">Study Tasks</CardTitle>
        <CardDescription>
          {completedCount} of {todos.length} completed
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Add a new study task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTodo()}
            className="flex-1 bg-input border-border rounded-lg text-foreground text-sm focus:border-primary/50 transition-colors duration-200"
          />
          <Button
            onClick={addTodo}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg py-5 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {todos.map((todo, idx) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-muted/40 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-muted/60 transition-all duration-200"
              style={{ animation: `slide-up-sm 0.4s ease-out ${idx * 50}ms backwards` }}
            >
              <Checkbox checked={todo.completed} onCheckedChange={() => toggleTodo(todo.id)} className="w-4 h-4" />
              {editingId === todo.id ? (
                <div className="flex gap-2 flex-1">
                  <Input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    autoFocus
                    className="flex-1 bg-input border-border rounded-lg text-sm"
                  />
                  <Button
                    size="sm"
                    onClick={() => saveEdit(todo.id)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs"
                  >
                    Save
                  </Button>
                </div>
              ) : (
                <>
                  <span
                    className={`flex-1 text-sm font-medium transition-all duration-200 ${
                      todo.completed ? "line-through text-muted-foreground opacity-50" : "text-foreground"
                    }`}
                  >
                    {todo.text}
                  </span>
                  <div className="flex gap-1 opacity-0 hover:opacity-100 transition-opacity duration-200">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => startEdit(todo.id, todo.text)}
                      className="h-8 w-8 p-0 hover:bg-primary/10 text-primary"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteTodo(todo.id)}
                      className="h-8 w-8 p-0 hover:bg-destructive/10 text-destructive"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <div className="text-center py-12">
            <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-muted-foreground opacity-40" />
            <p className="text-sm font-medium text-muted-foreground">No tasks yet. Add one to get started!</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
