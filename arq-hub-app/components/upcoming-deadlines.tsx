"use client"

import { Calendar, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const deadlines = [
  {
    project: "Casa Silva - Projeto Executivo",
    date: "28 Jan",
    daysLeft: 1,
    status: "urgent",
  },
  {
    project: "Apartamento Oliveira - Anteprojeto",
    date: "02 Fev",
    daysLeft: 6,
    status: "soon",
  },
  {
    project: "Loja Fashion Store - Interiores",
    date: "05 Fev",
    daysLeft: 9,
    status: "normal",
  },
  {
    project: "Reforma Costa - Estudo Preliminar",
    date: "10 Fev",
    daysLeft: 14,
    status: "normal",
  },
]

export function UpcomingDeadlines() {
  return (
    <div className="ios-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h3 className="text-base font-semibold text-foreground">Prazos Próximos</h3>
        </div>
        <button
          type="button"
          className="text-xs text-primary font-medium hover:underline"
        >
          Ver todos
        </button>
      </div>
      <div className="space-y-1">
        {deadlines.map((item) => (
          <div
            key={item.project}
            className="group flex items-center gap-3 p-3 -mx-2 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
          >
            <div
              className={cn(
                "w-1 h-10 rounded-full",
                item.status === "urgent" && "bg-[oklch(0.58_0.22_25)]",
                item.status === "soon" && "bg-[oklch(0.75_0.15_50)]",
                item.status === "normal" && "bg-[oklch(0.7_0.18_155)]"
              )}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {item.project}
              </p>
              <p className="text-xs text-muted-foreground">
                {item.date} • {item.daysLeft} dia{item.daysLeft !== 1 ? "s" : ""}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
    </div>
  )
}
