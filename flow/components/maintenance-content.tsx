"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Plus, X, Wrench, Calendar, DollarSign } from "lucide-react"

interface ServiceLog {
  id: string
  vehicle: string
  issue: string
  date: string
  cost: string
  status: "open" | "in-progress" | "resolved"
}

const sampleLogs: ServiceLog[] = [
  { id: "SV-001", vehicle: "KA-01-AB-1234", issue: "Engine oil change", date: "2026-02-15", cost: "Rs 4,500", status: "resolved" },
  { id: "SV-002", vehicle: "MH-02-CD-5678", issue: "Brake pad replacement", date: "2026-02-18", cost: "Rs 8,200", status: "in-progress" },
  { id: "SV-003", vehicle: "TN-03-EF-9012", issue: "Tire rotation", date: "2026-02-20", cost: "Rs 2,000", status: "open" },
  { id: "SV-004", vehicle: "DL-04-GH-3456", issue: "Transmission repair", date: "2026-02-10", cost: "Rs 25,000", status: "in-progress" },
  { id: "SV-005", vehicle: "GJ-05-IJ-7890", issue: "AC servicing", date: "2026-02-21", cost: "Rs 3,500", status: "resolved" },
]

const statusConfig = {
  open: { label: "Open", className: "bg-amber-50 text-amber-600 border-amber-200" },
  "in-progress": { label: "In Progress", className: "bg-blue-50 text-blue-600 border-blue-200" },
  resolved: { label: "Resolved", className: "bg-[#dcfce7] text-[#16a34a] border-[#16a34a]/20" },
}

export function MaintenanceContent() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="page-transition flex flex-col gap-6">
      <div className="flex items-center justify-between animate-float-up opacity-0">
        <div>
          <h2 className="text-xl font-bold text-foreground">Maintenance & Service Logs</h2>
          <p className="text-sm text-muted-foreground mt-1">Track vehicle maintenance and service history</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Log Service"}
        </button>
      </div>

      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 animate-scale-in">
          <h3 className="text-base font-semibold text-foreground mb-5">New Service Entry</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { id: "sv-vehicle", label: "Vehicle", placeholder: "Select vehicle", icon: Wrench },
              { id: "sv-issue", label: "Issue Description", placeholder: "Describe the issue", icon: Wrench },
              { id: "sv-date", label: "Service Date", placeholder: "2026-02-21", icon: Calendar },
              { id: "sv-cost", label: "Cost", placeholder: "Rs 0", icon: DollarSign },
            ].map((field, i) => (
              <div key={field.id} className="flex flex-col gap-2 animate-float-up opacity-0" style={{ animationDelay: `${i * 80}ms` }}>
                <Label htmlFor={field.id} className="text-sm font-medium text-foreground">{field.label}</Label>
                <div className="input-glow rounded-xl transition-all duration-300">
                  <Input
                    id={field.id}
                    placeholder={field.placeholder}
                    className="h-11 rounded-xl border-border bg-card text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:border-[#16a34a] transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <button className="px-6 py-2.5 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer">
              Save Entry
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Open Issues", value: "7", icon: Wrench, color: "text-amber-600 bg-amber-50" },
          { label: "In Progress", value: "4", icon: Wrench, color: "text-blue-600 bg-blue-50" },
          { label: "This Month Cost", value: "Rs 43,200", icon: DollarSign, color: "text-[#16a34a] bg-[#f0fdf4]" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border border-border p-5 hover-lift animate-float-up opacity-0"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <div className="text-2xl font-bold text-foreground mt-1">{stat.value}</div>
              </div>
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Service Log Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">ID</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Vehicle</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Issue</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Date</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Cost</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleLogs.map((log, i) => {
                const status = statusConfig[log.status]
                return (
                  <tr
                    key={log.id}
                    className={cn(
                      "group border-b border-border/50 last:border-b-0 transition-colors duration-200 hover:bg-[#f0fdf4]/50",
                      "animate-float-up opacity-0"
                    )}
                    style={{ animationDelay: `${300 + i * 80}ms` }}
                  >
                    <td className="px-6 py-4 text-sm font-mono font-medium text-[#16a34a]">{log.id}</td>
                    <td className="px-6 py-4 text-sm font-mono text-foreground">{log.vehicle}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{log.issue}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{log.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{log.cost}</td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={cn("text-xs font-medium rounded-full px-3 py-1 border", status.className)}>
                        {status.label}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
