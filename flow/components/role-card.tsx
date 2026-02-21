"use client"

import { cn } from "@/lib/utils"
import { LayoutDashboard, Truck, Shield } from "lucide-react"

interface RoleCardProps {
  role: "manager" | "dispatcher" | "admin"
  selected: boolean
  onClick: () => void
}

const roleConfig = {
  manager: {
    icon: LayoutDashboard,
    label: "Manager",
    description: "Full control",
  },
  dispatcher: {
    icon: Truck,
    label: "Dispatcher",
    description: "Trip management",
  },
  admin: {
    icon: Shield,
    label: "Admin",
    description: "System config",
  },
}

export function RoleCard({ role, selected, onClick }: RoleCardProps) {
  const config = roleConfig[role]
  const Icon = config.icon

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-xl border-2 px-3 py-2.5 transition-all duration-300 cursor-pointer w-full",
        "hover:shadow-md hover:-translate-y-0.5",
        selected
          ? "border-[#16a34a] bg-[#f0fdf4] shadow-[0_0_0_3px_rgba(22,163,74,0.1)]"
          : "border-border bg-card hover:border-[#16a34a]/40"
      )}
    >
      {/* Selection indicator */}
      <div
        className={cn(
          "absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300",
          selected
            ? "bg-[#16a34a] scale-100 opacity-100"
            : "bg-transparent scale-0 opacity-0"
        )}
      >
        <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
          <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300",
          selected
            ? "bg-[#16a34a] text-white"
            : "bg-muted text-muted-foreground group-hover:bg-[#dcfce7] group-hover:text-[#16a34a]"
        )}
      >
        <Icon className="w-4 h-4" />
      </div>

      <div className="text-left">
        <div className={cn(
          "text-xs font-semibold leading-tight transition-colors duration-300",
          selected ? "text-[#16a34a]" : "text-foreground"
        )}>
          {config.label}
        </div>
        <div className="text-[10px] text-muted-foreground leading-tight">{config.description}</div>
      </div>
    </button>
  )
}
