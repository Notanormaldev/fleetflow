"use client"

import { Truck, AlertTriangle, Package, Plus, Navigation } from "lucide-react"
import { KpiCard } from "@/components/kpi-card"
import { FleetTable } from "@/components/fleet-table"

export function DashboardContent() {
  return (
    <div className="page-transition flex flex-col gap-6">
      {/* Quick Actions */}
      <div className="flex items-center gap-3 animate-float-up opacity-0">
        <button className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer">
          <Plus className="w-4 h-4" />
          New Trip
        </button>
        <button className="group flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm font-semibold hover:border-[#16a34a]/40 hover:bg-[#f0fdf4] transition-all duration-300 cursor-pointer">
          <Truck className="w-4 h-4" />
          Add Vehicle
        </button>
        <button className="group flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm font-semibold hover:border-[#16a34a]/40 hover:bg-[#f0fdf4] transition-all duration-300 cursor-pointer">
          <Navigation className="w-4 h-4" />
          Track Fleet
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <KpiCard
          title="Active Fleet"
          value="247"
          change="+12.5%"
          changeType="positive"
          icon={Truck}
          index={0}
        />
        <KpiCard
          title="Maintenance Alerts"
          value="14"
          change="-3.2%"
          changeType="negative"
          icon={AlertTriangle}
          index={1}
        />
        <KpiCard
          title="Pending Cargo"
          value="89"
          change="+5.8%"
          changeType="positive"
          icon={Package}
          index={2}
        />
      </div>

      {/* Fleet Table */}
      <FleetTable />
    </div>
  )
}
