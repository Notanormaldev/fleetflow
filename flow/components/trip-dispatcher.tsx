"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Plus, X, Navigation, MapPin, Fuel } from "lucide-react"

interface Trip {
  id: string
  vehicle: string
  driver: string
  origin: string
  destination: string
  cargo: string
  fuelCost: string
  status: "scheduled" | "in-transit" | "delivered" | "cancelled"
}

const sampleTrips: Trip[] = [
  { id: "TP-001", vehicle: "KA-01-AB-1234", driver: "Rahul S.", origin: "Mumbai", destination: "Pune", cargo: "12 Ton", fuelCost: "Rs 8,500", status: "in-transit" },
  { id: "TP-002", vehicle: "MH-02-CD-5678", driver: "Priya M.", origin: "Delhi", destination: "Jaipur", cargo: "8 Ton", fuelCost: "Rs 6,200", status: "scheduled" },
  { id: "TP-003", vehicle: "TN-03-EF-9012", driver: "Amit K.", origin: "Chennai", destination: "Bangalore", cargo: "1 Ton", fuelCost: "Rs 3,800", status: "delivered" },
  { id: "TP-004", vehicle: "DL-04-GH-3456", driver: "Sara T.", origin: "Hyderabad", destination: "Vizag", cargo: "20 Ton", fuelCost: "Rs 12,000", status: "in-transit" },
  { id: "TP-005", vehicle: "GJ-05-IJ-7890", driver: "Vikram R.", origin: "Ahmedabad", destination: "Surat", cargo: "5 Ton", fuelCost: "Rs 2,500", status: "cancelled" },
]

const statusConfig = {
  scheduled: { label: "Scheduled", className: "bg-blue-50 text-blue-600 border-blue-200" },
  "in-transit": { label: "In Transit", className: "bg-[#dcfce7] text-[#16a34a] border-[#16a34a]/20" },
  delivered: { label: "Delivered", className: "bg-muted text-muted-foreground border-border" },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-600 border-red-200" },
}

export function TripDispatcherContent() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="page-transition flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-float-up opacity-0">
        <div>
          <h2 className="text-xl font-bold text-foreground">Trip Dispatcher</h2>
          <p className="text-sm text-muted-foreground mt-1">Create and manage fleet trips</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Create Trip"}
        </button>
      </div>

      {/* Create Trip Form */}
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 animate-scale-in">
          <h3 className="text-base font-semibold text-foreground mb-5">New Trip Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { id: "vehicle", label: "Select Vehicle", placeholder: "KA-01-XX-0000", icon: Navigation },
              { id: "driver", label: "Select Driver", placeholder: "Choose driver", icon: Navigation },
              { id: "cargo", label: "Cargo Weight", placeholder: "12 Ton", icon: Navigation },
              { id: "origin", label: "Origin", placeholder: "Mumbai", icon: MapPin },
              { id: "destination", label: "Destination", placeholder: "Pune", icon: MapPin },
              { id: "fuel", label: "Est. Fuel Cost", placeholder: "Rs 8,500", icon: Fuel },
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
              Dispatch Trip
            </button>
          </div>
        </div>
      )}

      {/* Trip Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Scheduled", value: "12", color: "bg-blue-50 text-blue-600" },
          { label: "In Transit", value: "8", color: "bg-[#dcfce7] text-[#16a34a]" },
          { label: "Delivered", value: "156", color: "bg-muted text-muted-foreground" },
          { label: "Cancelled", value: "3", color: "bg-red-50 text-red-600" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border border-border p-4 hover-lift animate-float-up opacity-0"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <span className="text-sm text-muted-foreground">{stat.label}</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl font-bold text-foreground">{stat.value}</span>
              <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", stat.color)}>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Trip Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Trip ID</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Vehicle</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Driver</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Route</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Cargo</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Fuel Cost</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleTrips.map((trip, i) => {
                const status = statusConfig[trip.status]
                return (
                  <tr
                    key={trip.id}
                    className={cn(
                      "group border-b border-border/50 last:border-b-0 transition-colors duration-200 hover:bg-[#f0fdf4]/50 cursor-pointer",
                      "animate-float-up opacity-0"
                    )}
                    style={{ animationDelay: `${300 + i * 80}ms` }}
                  >
                    <td className="px-6 py-4 text-sm font-mono font-medium text-[#16a34a]">{trip.id}</td>
                    <td className="px-6 py-4 text-sm font-mono text-foreground">{trip.vehicle}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{trip.driver}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <span>{trip.origin}</span>
                        <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
                          <path d="M0 4H14M14 4L10 0.5M14 4L10 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>{trip.destination}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{trip.cargo}</td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{trip.fuelCost}</td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={cn("text-xs font-medium rounded-full px-3 py-1 border", status.className)}>
                        {trip.status === "in-transit" && (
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
    </div>
  )
}
