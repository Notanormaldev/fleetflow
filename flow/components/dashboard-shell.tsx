"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { SidebarNav } from "@/components/sidebar-nav"
import { TopNav } from "@/components/top-nav"
import { DashboardContent } from "@/components/dashboard-content"
import { VehicleRegistryContent } from "@/components/vehicle-registry"
import { TripDispatcherContent } from "@/components/trip-dispatcher"
import { MaintenanceContent } from "@/components/maintenance-content"
import { ExpenseContent } from "@/components/expense-content"
import { PerformanceContent } from "@/components/performance-content"
import { AnalyticsContent } from "@/components/analytics-content"

const pageTitles: Record<string, string> = {
  dashboard: "Dashboard",
  vehicles: "Vehicle Registry",
  trips: "Trip Dispatcher",
  maintenance: "Maintenance",
  expenses: "Trip & Expense",
  performance: "Performance",
  analytics: "Analytics",
}

export function DashboardShell() {
  const [activePage, setActivePage] = useState("dashboard")
  const [collapsed, setCollapsed] = useState(false)

  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardContent />
      case "vehicles":
        return <VehicleRegistryContent />
      case "trips":
        return <TripDispatcherContent />
      case "maintenance":
        return <MaintenanceContent />
      case "expenses":
        return <ExpenseContent />
      case "performance":
        return <PerformanceContent />
      case "analytics":
        return <AnalyticsContent />
      default:
        return <DashboardContent />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SidebarNav
        activePage={activePage}
        onNavigate={setActivePage}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />
      <div
        className={cn(
          "transition-all duration-300",
          collapsed ? "ml-[72px]" : "ml-[260px]"
        )}
      >
        <TopNav pageTitle={pageTitles[activePage] || "Dashboard"} />
        <main className="p-6" key={activePage}>
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
