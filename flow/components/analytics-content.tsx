"use client"

import { cn } from "@/lib/utils"
import { Fuel, TrendingUp, DollarSign, BarChart3, ArrowUpRight, ArrowDownRight } from "lucide-react"

const monthlyData = [
  { month: "Sep", revenue: 65, expenses: 42 },
  { month: "Oct", revenue: 72, expenses: 45 },
  { month: "Nov", revenue: 68, expenses: 48 },
  { month: "Dec", revenue: 85, expenses: 52 },
  { month: "Jan", revenue: 78, expenses: 46 },
  { month: "Feb", revenue: 92, expenses: 50 },
]

const roiData = [
  { vehicle: "KA-01-AB-1234", revenue: "Rs 4,50,000", cost: "Rs 1,80,000", roi: "150%", trend: "up" as const },
  { vehicle: "MH-02-CD-5678", revenue: "Rs 3,20,000", cost: "Rs 1,40,000", roi: "128%", trend: "up" as const },
  { vehicle: "TN-03-EF-9012", revenue: "Rs 2,80,000", cost: "Rs 1,60,000", roi: "75%", trend: "down" as const },
  { vehicle: "DL-04-GH-3456", revenue: "Rs 1,95,000", cost: "Rs 1,20,000", roi: "62%", trend: "down" as const },
]

export function AnalyticsContent() {
  const maxValue = 100

  return (
    <div className="page-transition flex flex-col gap-6">
      <div className="animate-float-up opacity-0">
        <h2 className="text-xl font-bold text-foreground">Analytics & Reports</h2>
        <p className="text-sm text-muted-foreground mt-1">Comprehensive fleet analytics and financial overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Monthly Revenue", value: "Rs 9,20,000", icon: DollarSign, change: "+18.2%", up: true },
          { label: "Fuel Efficiency", value: "8.3 km/l", icon: Fuel, change: "+4.5%", up: true },
          { label: "Total Expenses", value: "Rs 5,00,000", icon: TrendingUp, change: "+6.1%", up: false },
          { label: "Net Profit", value: "Rs 4,20,000", icon: BarChart3, change: "+24.8%", up: true },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border border-border p-5 hover-lift animate-float-up opacity-0"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#f0fdf4] flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-[#16a34a]" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-semibold",
                stat.up ? "text-[#16a34a]" : "text-red-500"
              )}>
                {stat.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {stat.change}
              </div>
            </div>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
            <div className="text-xl font-bold text-foreground mt-0.5">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Revenue vs Expenses */}
        <div className="bg-card rounded-2xl border border-border p-6 animate-float-up opacity-0 delay-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-foreground">Revenue vs Expenses</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Last 6 months comparison</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#16a34a]" />
                <span className="text-xs text-muted-foreground">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#dcfce7]" />
                <span className="text-xs text-muted-foreground">Expenses</span>
              </div>
            </div>
          </div>

          {/* Custom bar chart */}
          <div className="flex items-end gap-4 h-48">
            {monthlyData.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-1 h-40">
                  <div
                    className="flex-1 bg-[#16a34a] rounded-t-md transition-all duration-700 ease-out animate-float-up opacity-0"
                    style={{
                      height: `${(d.revenue / maxValue) * 100}%`,
                      animationDelay: `${400 + i * 100}ms`
                    }}
                  />
                  <div
                    className="flex-1 bg-[#dcfce7] rounded-t-md transition-all duration-700 ease-out animate-float-up opacity-0"
                    style={{
                      height: `${(d.expenses / maxValue) * 100}%`,
                      animationDelay: `${450 + i * 100}ms`
                    }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fuel Efficiency Trend */}
        <div className="bg-card rounded-2xl border border-border p-6 animate-float-up opacity-0 delay-300">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-foreground">Fuel Efficiency Trend</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Average km/l across fleet</p>
          </div>

          <div className="relative h-48 flex items-end">
            <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fuel-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#16a34a" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#16a34a" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[0, 1, 2, 3].map(i => (
                <line key={i} x1="0" y1={i * 60} x2="400" y2={i * 60} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
              ))}
              {/* Area fill */}
              <path
                d="M0,140 C60,120 80,100 133,90 C186,80 210,85 267,60 C324,35 360,25 400,20 L400,180 L0,180 Z"
                fill="url(#fuel-gradient)"
                className="animate-fade-in delay-500"
              />
              {/* Line */}
              <path
                d="M0,140 C60,120 80,100 133,90 C186,80 210,85 267,60 C324,35 360,25 400,20"
                fill="none"
                stroke="#16a34a"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-fade-in delay-400"
              />
              {/* Dots */}
              {[
                { x: 0, y: 140 },
                { x: 80, y: 100 },
                { x: 160, y: 90 },
                { x: 240, y: 70 },
                { x: 320, y: 40 },
                { x: 400, y: 20 },
              ].map((dot, i) => (
                <circle
                  key={i}
                  cx={dot.x}
                  cy={dot.y}
                  r="4"
                  fill="white"
                  stroke="#16a34a"
                  strokeWidth="2"
                  className="animate-scale-in"
                  style={{ animationDelay: `${600 + i * 100}ms`, transformOrigin: `${dot.x}px ${dot.y}px` }}
                />
              ))}
            </svg>
          </div>

          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            {["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"].map(m => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Vehicle ROI Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-400">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Vehicle ROI Analysis</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Return on investment per vehicle</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Vehicle</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Revenue</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Total Cost</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">ROI</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Trend</th>
              </tr>
            </thead>
            <tbody>
              {roiData.map((row, i) => (
                <tr
                  key={row.vehicle}
                  className={cn(
                    "border-b border-border/50 last:border-b-0 transition-colors duration-200 hover:bg-[#f0fdf4]/50",
                    "animate-float-up opacity-0"
                  )}
                  style={{ animationDelay: `${500 + i * 80}ms` }}
                >
                  <td className="px-6 py-4 text-sm font-mono font-medium text-foreground">{row.vehicle}</td>
                  <td className="px-6 py-4 text-sm font-medium text-[#16a34a]">{row.revenue}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{row.cost}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-sm font-bold",
                      parseInt(row.roi) > 100 ? "text-[#16a34a]" : "text-amber-600"
                    )}>
                      {row.roi}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {row.trend === "up" ? (
                      <div className="flex items-center gap-1 text-[#16a34a]">
                        <ArrowUpRight className="w-4 h-4" />
                        <span className="text-xs font-medium">Growing</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-amber-500">
                        <ArrowDownRight className="w-4 h-4" />
                        <span className="text-xs font-medium">Declining</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
