"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { name: "Em andamento", value: 12, color: "oklch(0.59 0.2 255)" },
  { name: "Em revisão", value: 4, color: "oklch(0.75 0.15 50)" },
  { name: "Aguardando cliente", value: 3, color: "oklch(0.7 0.18 155)" },
  { name: "Concluídos", value: 8, color: "oklch(0.55 0.01 250)" },
]

export function ProjectsStatus() {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="ios-card p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">Projetos por Status</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{total} projetos totais</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="h-48 w-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(1 0 0)",
                  border: "1px solid oklch(0.9 0.005 250)",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
                itemStyle={{ color: "oklch(0.15 0.01 250)" }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-semibold text-foreground">{total}</p>
              <p className="text-xs text-muted-foreground">projetos</p>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <div className="flex-1 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{item.name}</span>
                <span className="text-sm font-medium text-foreground">{item.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
