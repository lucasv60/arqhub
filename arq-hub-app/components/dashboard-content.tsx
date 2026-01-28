"use client"

import { StatsCards } from "./stats-cards"
import { RevenueChart } from "./revenue-chart"
import { ProjectsStatus } from "./projects-status"
import { UpcomingDeadlines } from "./upcoming-deadlines"
import { TodayDemands } from "./today-demands"
import { RecentActivity } from "./recent-activity"

export function DashboardContent() {
  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Visão geral do seu escritório
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart />
        <ProjectsStatus />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <UpcomingDeadlines />
        <TodayDemands />
        <RecentActivity />
      </div>
    </div>
  )
}
