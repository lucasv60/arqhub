"use client"

import {
  FolderKanban,
  AlertTriangle,
  FileText,
  DollarSign,
  Clock,
  ListTodo,
} from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    label: "Projetos em andamento",
    value: "12",
    change: "+2 este mês",
    icon: FolderKanban,
    color: "bg-[oklch(0.59_0.2_255/0.1)]",
    iconColor: "text-primary",
  },
  {
    label: "Projetos em atraso",
    value: "3",
    change: "-1 vs semana passada",
    icon: AlertTriangle,
    color: "bg-[oklch(0.75_0.15_50/0.1)]",
    iconColor: "text-[oklch(0.75_0.15_50)]",
  },
  {
    label: "Orçamentos pendentes",
    value: "8",
    change: "+3 novos leads",
    icon: FileText,
    color: "bg-[oklch(0.7_0.18_155/0.1)]",
    iconColor: "text-[oklch(0.7_0.18_155)]",
  },
  {
    label: "Faturamento do mês",
    value: "R$ 45.200",
    change: "+12% vs mês anterior",
    icon: DollarSign,
    color: "bg-[oklch(0.7_0.18_155/0.1)]",
    iconColor: "text-[oklch(0.7_0.18_155)]",
  },
  {
    label: "A receber",
    value: "R$ 28.500",
    change: "5 parcelas pendentes",
    icon: Clock,
    color: "bg-[oklch(0.59_0.2_255/0.1)]",
    iconColor: "text-primary",
  },
  {
    label: "Demandas do dia",
    value: "7",
    change: "3 alta prioridade",
    icon: ListTodo,
    color: "bg-[oklch(0.58_0.22_25/0.1)]",
    iconColor: "text-[oklch(0.58_0.22_25)]",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="ios-card p-4 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={cn("p-2 rounded-xl", stat.color)}>
              <stat.icon className={cn("w-4 h-4", stat.iconColor)} />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground line-clamp-1">{stat.label}</p>
            <p className="text-xs text-muted-foreground/80">{stat.change}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
