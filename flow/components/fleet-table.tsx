"use client"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface FleetTableRow {
  id: string
  trip: string
  vehicle: string
  driver: string
  status: "active" | "idle" | "maintenance" | "completed"
  origin: string
  destination: string
}

const sampleData: FleetTableRow[] = [
  { id: "TR-001", trip: "Express Delivery", vehicle: "KA-01-AB-1234", driver: "Rahul S.", status: "active", origin: "Mumbai", destination: "Pune" },
  { id: "TR-002", trip: "Bulk Cargo", vehicle: "MH-02-CD-5678", driver: "Priya M.", status: "active", origin: "Delhi", destination: "Jaipur" },
  { id: "TR-003", trip: "Cold Chain", vehicle: "TN-03-EF-9012", driver: "Amit K.", status: "idle", origin: "Chennai", destination: "Bangalore" },
  { id: "TR-004", trip: "Last Mile", vehicle: "DL-04-GH-3456", driver: "Sara T.", status: "completed", origin: "Hyderabad", destination: "Vizag" },
  { id: "TR-005", trip: "Hazmat", vehicle: "GJ-05-IJ-7890", driver: "Vikram R.", status: "maintenance", origin: "Ahmedabad", destination: "Surat" },
  { id: "TR-006", trip: "Parcel Run", vehicle: "RJ-06-KL-2345", driver: "Neha D.", status: "active", origin: "Kolkata", destination: "Patna" },
]

const statusConfig = {
  active: { label: "Active", className: "bg-[#dcfce7] text-[#16a34a] border-[#16a34a]/20" },
  idle: { label: "Idle", className: "bg-amber-50 text-amber-600 border-amber-200" },
  maintenance: { label: "Maintenance", className: "bg-red-50 text-red-600 border-red-200" },
  completed: { label: "Completed", className: "bg-muted text-muted-foreground border-border" },
}

export function FleetTable() {
  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-300">
      {/* Table header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div>
          <h3 className="text-base font-semibold text-foreground">Fleet Overview</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Real-time tracking of all active trips</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-[#16a34a] text-white text-sm font-medium hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer">
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Trip ID</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Trip</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Vehicle</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Driver</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Route</th>
              <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row, i) => {
              const status = statusConfig[row.status]
              return (
                <tr
                  key={row.id}
                  className={cn(
                    "group border-b border-border/50 last:border-b-0 transition-colors duration-200 hover:bg-[#f0fdf4]/50 cursor-pointer",
                    "animate-float-up opacity-0"
                  )}
                  style={{ animationDelay: `${400 + i * 80}ms` }}
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono font-medium text-[#16a34a]">{row.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-foreground">{row.trip}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-muted-foreground">{row.vehicle}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#dcfce7] flex items-center justify-center text-xs font-bold text-[#16a34a]">
                        {row.driver.charAt(0)}
                      </div>
                      <span className="text-sm text-foreground">{row.driver}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <span>{row.origin}</span>
                      <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                        <path d="M0 4H14M14 4L10 0.5M14 4L10 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>{row.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={cn("text-xs font-medium rounded-full px-3 py-1 border", status.className)}>
                      {row.status === "active" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] mr-1.5 animate-pulse-soft" />
                      )}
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
  )
}
