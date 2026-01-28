"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const data = [
  { month: "Jan", receita: 32000 },
  { month: "Fev", receita: 28000 },
  { month: "Mar", receita: 45000 },
  { month: "Abr", receita: 38000 },
  { month: "Mai", receita: 52000 },
  { month: "Jun", receita: 48000 },
  { month: "Jul", receita: 55000 },
  { month: "Ago", receita: 45200 },
]

export function RevenueChart() {
  return (
    <div className="ios-card p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">Receita Mensal</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Últimos 8 meses</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full">
          <span className="text-xs font-medium text-muted-foreground">2026</span>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <defs>
              <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.59 0.2 255)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.59 0.2 255)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.9 0.005 250)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.5 0.01 250)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.5 0.01 250)", fontSize: 12 }}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(1 0 0)",
                border: "1px solid oklch(0.9 0.005 250)",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              labelStyle={{ color: "oklch(0.15 0.01 250)", fontWeight: 500 }}
              itemStyle={{ color: "oklch(0.59 0.2 255)" }}
              formatter={(value: number) =>
                new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(value)
              }
            />
            <Area
              type="monotone"
              dataKey="receita"
              stroke="oklch(0.59 0.2 255)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorReceita)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
