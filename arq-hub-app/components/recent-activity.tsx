"use client"

import {
  Activity,
  FileText,
  DollarSign,
  FileSignature,
  FolderKanban,
} from "lucide-react"
import { cn } from "@/lib/utils"

const activities = [
  {
    icon: DollarSign,
    text: "Pagamento recebido - Casa Silva",
    time: "Há 2 horas",
    color: "bg-[oklch(0.7_0.18_155/0.1)]",
    iconColor: "text-[oklch(0.7_0.18_155)]",
  },
  {
    icon: FileSignature,
    text: "Contrato assinado - Projeto Oliveira",
    time: "Há 4 horas",
    color: "bg-[oklch(0.59_0.2_255/0.1)]",
    iconColor: "text-primary",
  },
  {
    icon: FileText,
    text: "Orçamento enviado - Cliente novo",
    time: "Ontem",
    color: "bg-[oklch(0.75_0.15_50/0.1)]",
    iconColor: "text-[oklch(0.75_0.15_50)]",
  },
  {
    icon: FolderKanban,
    text: "Projeto concluído - Reforma Costa",
    time: "Ontem",
    color: "bg-[oklch(0.59_0.2_255/0.1)]",
    iconColor: "text-primary",
  },
]

export function RecentActivity() {
  return (
    <div className="ios-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <h3 className="text-base font-semibold text-foreground">Atividade Recente</h3>
        </div>
      </div>
      <div className="space-y-1">
        {activities.map((item, index) => (
          <div
            key={index}
            className="group flex items-center gap-3 p-3 -mx-2 rounded-xl hover:bg-secondary/50 transition-colors"
          >
            <div className={cn("p-2 rounded-xl", item.color)}>
              <item.icon className={cn("w-4 h-4", item.iconColor)} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">{item.text}</p>
              <p className="text-xs text-muted-foreground">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
