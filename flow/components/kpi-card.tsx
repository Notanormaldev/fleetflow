"use client"

import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface KpiCardProps {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative" | "neutral"
  icon: LucideIcon
  index: number
}

export function KpiCard({ title, value, change, changeType, icon: Icon, index }: KpiCardProps) {
  return (
    <div
      className={cn(
        "group relative bg-card rounded-2xl border border-border p-6 hover-lift cursor-default",
        "animate-float-up opacity-0"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Subtle gradient accent */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#16a34a]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          <span className="text-3xl font-bold text-foreground tracking-tight">{value}</span>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={cn(
              "text-xs font-semibold px-2 py-0.5 rounded-full",
              changeType === "positive" && "bg-[#dcfce7] text-[#16a34a]",
              changeType === "negative" && "bg-red-50 text-red-600",
              changeType === "neutral" && "bg-muted text-muted-foreground"
            )}>
              {change}
            </span>
            <span className="text-xs text-muted-foreground">vs last week</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] flex items-center justify-center group-hover:bg-[#dcfce7] transition-colors duration-300">
          <Icon className="w-6 h-6 text-[#16a34a]" />
        </div>
      </div>

      {/* Mini chart line */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <svg viewBox="0 0 200 40" className="w-full h-8">
          <defs>
            <linearGradient id={`kpi-gradient-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={index === 0 ? "M0,30 Q25,25 50,20 T100,15 T150,10 T200,5" :
              index === 1 ? "M0,20 Q25,15 50,25 T100,10 T150,20 T200,8" :
              "M0,25 Q25,30 50,15 T100,20 T150,8 T200,12"}
            fill="none"
            stroke="#16a34a"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100 + 400}ms` }}
          />
          <path
            d={index === 0 ? "M0,30 Q25,25 50,20 T100,15 T150,10 T200,5 L200,40 L0,40 Z" :
              index === 1 ? "M0,20 Q25,15 50,25 T100,10 T150,20 T200,8 L200,40 L0,40 Z" :
              "M0,25 Q25,30 50,15 T100,20 T150,8 T200,12 L200,40 L0,40 Z"}
            fill={`url(#kpi-gradient-${index})`}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100 + 400}ms` }}
          />
        </svg>
      </div>
    </div>
  )
}
