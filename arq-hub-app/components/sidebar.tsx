"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  FolderKanban,
  Users,
  ClipboardList,
  ListTodo,
  Calendar,
  DollarSign,
  UserCog,
  FileSignature,
  Settings,
  ChevronLeft,
  Menu,
} from "lucide-react"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: FileText, label: "Orçamentos", href: "/orcamentos" },
  { icon: FolderKanban, label: "Projetos", href: "/projetos" },
  { icon: Users, label: "Clientes", href: "/clientes" },
  { icon: ClipboardList, label: "Briefings", href: "/briefings" },
  { icon: ListTodo, label: "Demandas", href: "/demandas" },
  { icon: Calendar, label: "Calendário", href: "/calendario" },
  { icon: DollarSign, label: "Financeiro", href: "/financeiro" },
  { icon: UserCog, label: "Equipe & Ponto", href: "/equipe" },
  { icon: FileSignature, label: "Contratos", href: "/contratos" },
  { icon: Settings, label: "Configurações", href: "/configuracoes" },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Mobile overlay */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 ios-glass flex items-center px-4">
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-xl hover:bg-secondary transition-colors"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1 flex justify-center">
          <span className="text-lg font-semibold text-foreground">ARQHUB</span>
        </div>
        <div className="w-9" />
      </div>

      {/* Mobile sidebar overlay */}
      {collapsed && (
        <div
          className="lg:hidden fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40"
          onClick={() => setCollapsed(false)}
          onKeyDown={(e) => e.key === "Escape" && setCollapsed(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 lg:z-0 h-screen",
          "flex flex-col ios-glass",
          "transition-all duration-300 ease-out",
          collapsed ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          "w-64 lg:w-64"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">A</span>
            </div>
            <span className="text-lg font-semibold text-foreground">ARQHUB</span>
          </div>
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setCollapsed(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                      "text-sm font-medium",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-sm font-medium text-muted-foreground">JD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">João Designer</p>
              <p className="text-xs text-muted-foreground truncate">Arquiteto</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
