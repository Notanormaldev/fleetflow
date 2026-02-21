"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Truck, Fuel, Clock, Award } from "lucide-react"

const drivers = [
  { name: "Rahul S.", trips: 45, rating: 4.8, onTime: "96%", fuelEff: "8.2 km/l" },
  { name: "Priya M.", trips: 38, rating: 4.7, onTime: "94%", fuelEff: "7.9 km/l" },
  { name: "Amit K.", trips: 42, rating: 4.6, onTime: "91%", fuelEff: "8.5 km/l" },
  { name: "Sara T.", trips: 35, rating: 4.9, onTime: "98%", fuelEff: "8.1 km/l" },
  { name: "Vikram R.", trips: 40, rating: 4.5, onTime: "89%", fuelEff: "7.6 km/l" },
]

const vehicles = [
  { plate: "KA-01-AB-1234", utilization: 92, trips: 68, revenue: "Rs 4,50,000" },
  { plate: "MH-02-CD-5678", utilization: 85, trips: 52, revenue: "Rs 3,20,000" },
  { plate: "TN-03-EF-9012", utilization: 78, trips: 45, revenue: "Rs 2,80,000" },
  { plate: "DL-04-GH-3456", utilization: 65, trips: 30, revenue: "Rs 1,95,000" },
]

export function PerformanceContent() {
  return (
    <div className="page-transition flex flex-col gap-6">
      <div className="animate-float-up opacity-0">
        <h2 className="text-xl font-bold text-foreground">Performance</h2>
        <p className="text-sm text-muted-foreground mt-1">Driver and vehicle performance metrics</p>
      </div>

      {/* Performance KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Fleet Utilization", value: "82%", icon: Truck, trend: "+5.2%", up: true },
          { label: "Avg Fuel Efficiency", value: "8.1 km/l", icon: Fuel, trend: "+2.4%", up: true },
          { label: "On-Time Delivery", value: "94%", icon: Clock, trend: "-1.1%", up: false },
          { label: "Top Rating", value: "4.9/5", icon: Award, trend: "+0.3", up: true },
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
                "flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                stat.up ? "bg-[#dcfce7] text-[#16a34a]" : "bg-red-50 text-red-500"
              )}>
                {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
            <div className="text-2xl font-bold text-foreground mt-0.5">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Two column layout: Drivers + Vehicles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Drivers */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-200">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">Top Drivers</h3>
            <p className="text-xs text-muted-foreground mt-0.5">This month performance ranking</p>
          </div>
          <div className="divide-y divide-border/50">
            {drivers.map((driver, i) => (
              <div
                key={driver.name}
                className="flex items-center justify-between px-6 py-4 hover:bg-[#f0fdf4]/50 transition-colors duration-200 animate-float-up opacity-0"
                style={{ animationDelay: `${300 + i * 80}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#dcfce7] flex items-center justify-center text-sm font-bold text-[#16a34a]">
                      {driver.name.charAt(0)}
                    </div>
                    {i < 3 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#16a34a] flex items-center justify-center text-[10px] font-bold text-white">
                        {i + 1}
                      </div>
                    )}
                  </div>
                  <div>
                    <span className="text-sm font-medium text-foreground">{driver.name}</span>
                    <div className="text-xs text-muted-foreground">{driver.trips} trips</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <div className="text-xs text-muted-foreground">On Time</div>
                    <div className="text-sm font-semibold text-foreground">{driver.onTime}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Fuel Eff.</div>
                    <div className="text-sm font-semibold text-foreground">{driver.fuelEff}</div>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    {driver.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Utilization */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-300">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">Vehicle Utilization</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Monthly utilization rate</p>
          </div>
          <div className="divide-y divide-border/50">
            {vehicles.map((v, i) => (
              <div
                key={v.plate}
                className="px-6 py-4 hover:bg-[#f0fdf4]/50 transition-colors duration-200 animate-float-up opacity-0"
                style={{ animationDelay: `${400 + i * 80}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#f0fdf4] flex items-center justify-center">
                      <Truck className="w-4 h-4 text-[#16a34a]" />
                    </div>
                    <span className="text-sm font-mono font-medium text-foreground">{v.plate}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{v.utilization}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${v.utilization}%`,
                      backgroundColor: v.utilization > 85 ? '#16a34a' : v.utilization > 70 ? '#22c55e' : '#f59e0b'
                    }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>{v.trips} trips</span>
                  <span>{v.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
