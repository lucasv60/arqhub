"use client"

import { ListTodo, Check, Circle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const initialDemands = [
  {
    id: 1,
    task: "Revisar plantas baixas - Casa Silva",
    priority: "high",
    completed: false,
  },
  {
    id: 2,
    task: "Enviar orçamento - Cliente novo",
    priority: "high",
    completed: false,
  },
  {
    id: 3,
    task: "Reunião com fornecedor",
    priority: "medium",
    completed: true,
  },
  {
    id: 4,
    task: "Atualizar cronograma - Projeto Oliveira",
    priority: "medium",
    completed: false,
  },
  {
    id: 5,
    task: "Responder e-mails pendentes",
    priority: "low",
    completed: false,
  },
]

export function TodayDemands() {
  const [demands, setDemands] = useState(initialDemands)

  const toggleDemand = (id: number) => {
    setDemands((prev) =>
      prev.map((d) => (d.id === id ? { ...d, completed: !d.completed } : d))
    )
  }

  const completedCount = demands.filter((d) => d.completed).length

  return (
    <div className="ios-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ListTodo className="w-4 h-4 text-primary" />
          <h3 className="text-base font-semibold text-foreground">Demandas do Dia</h3>
        </div>
        <span className="text-xs text-muted-foreground">
          {completedCount}/{demands.length}
        </span>
      </div>
      <div className="space-y-1">
        {demands.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => toggleDemand(item.id)}
            className="w-full group flex items-center gap-3 p-3 -mx-2 rounded-xl hover:bg-secondary/50 transition-colors text-left"
          >
            <div
              className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                item.completed
                  ? "bg-primary border-primary"
                  : "border-muted-foreground/30"
              )}
            >
              {item.completed ? (
                <Check className="w-3 h-3 text-primary-foreground" />
              ) : (
                <Circle className="w-3 h-3 text-transparent" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-sm transition-all truncate",
                  item.completed
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                )}
              >
                {item.task}
              </p>
            </div>
            <div
              className={cn(
                "w-2 h-2 rounded-full",
                item.priority === "high" && "bg-[oklch(0.58_0.22_25)]",
                item.priority === "medium" && "bg-[oklch(0.75_0.15_50)]",
                item.priority === "low" && "bg-[oklch(0.7_0.18_155)]"
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
