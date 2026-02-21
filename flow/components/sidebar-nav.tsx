"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Truck,
  Navigation,
  Wrench,
  Receipt,
  BarChart3,
  LineChart,
  ChevronLeft,
  LogOut,
} from "lucide-react"

interface SidebarNavProps {
  activePage: string
  onNavigate: (page: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "vehicles", label: "Vehicle Registry", icon: Truck },
  { id: "trips", label: "Trip Dispatcher", icon: Navigation },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
  { id: "expenses", label: "Trip & Expense", icon: Receipt },
  { id: "performance", label: "Performance", icon: BarChart3 },
  { id: "analytics", label: "Analytics", icon: LineChart },
]

export function SidebarNav({ activePage, onNavigate, collapsed, onToggleCollapse }: SidebarNavProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-card border-r border-border flex flex-col transition-all duration-300 z-40",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-border shrink-0">
        <div className="w-9 h-9 rounded-xl bg-[#16a34a] flex items-center justify-center shrink-0">
          <Truck className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <span className="text-lg font-bold text-foreground tracking-tight">Fleet</span>
            <span className="text-lg font-bold text-[#16a34a] tracking-tight">Flow</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item, i) => {
          const Icon = item.icon
          const isActive = activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer",
                "animate-float-up opacity-0",
                isActive
                  ? "bg-[#f0fdf4] text-[#16a34a]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Active indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#16a34a] rounded-r-full transition-all duration-300" />
              )}
              <Icon className={cn(
                "w-5 h-5 shrink-0 transition-colors duration-200",
                isActive ? "text-[#16a34a]" : "text-muted-foreground group-hover:text-foreground"
              )} />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
              {/* Hover tooltip for collapsed state */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-3 py-1.5 bg-foreground text-background text-xs font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                  {item.label}
                </div>
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 flex flex-col gap-2 border-t border-border pt-4">
        <button
          onClick={onToggleCollapse}
          className="flex items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200 cursor-pointer"
        >
          <ChevronLeft
            className={cn(
              "w-5 h-5 transition-transform duration-300",
              collapsed && "rotate-180"
            )}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
        <button
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200 cursor-pointer"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  )
}
