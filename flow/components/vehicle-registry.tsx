"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Plus, Search, Truck, Edit2, Trash2, X } from "lucide-react"

interface Vehicle {
  id: string
  plate: string
  type: string
  model: string
  maxPayload: string
  odometer: string
  status: "available" | "in-use" | "maintenance"
}

const sampleVehicles: Vehicle[] = [
  { id: "V-001", plate: "KA-01-AB-1234", type: "Heavy", model: "Tata Prima", maxPayload: "25 Ton", odometer: "124,500 km", status: "available" },
  { id: "V-002", plate: "MH-02-CD-5678", type: "Medium", model: "Eicher Pro", maxPayload: "12 Ton", odometer: "89,200 km", status: "in-use" },
  { id: "V-003", plate: "TN-03-EF-9012", type: "Light", model: "Tata Ace", maxPayload: "1.5 Ton", odometer: "45,800 km", status: "available" },
  { id: "V-004", plate: "DL-04-GH-3456", type: "Heavy", model: "Ashok Leyland", maxPayload: "30 Ton", odometer: "210,000 km", status: "maintenance" },
  { id: "V-005", plate: "GJ-05-IJ-7890", type: "Medium", model: "BharatBenz", maxPayload: "16 Ton", odometer: "67,300 km", status: "in-use" },
]

const statusConfig = {
  available: { label: "Available", className: "bg-[#dcfce7] text-[#16a34a] border-[#16a34a]/20" },
  "in-use": { label: "In Use", className: "bg-blue-50 text-blue-600 border-blue-200" },
  maintenance: { label: "Maintenance", className: "bg-amber-50 text-amber-600 border-amber-200" },
}

export function VehicleRegistryContent() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="page-transition flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-float-up opacity-0">
        <div>
          <h2 className="text-xl font-bold text-foreground">Vehicle Registry</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage your fleet assets and vehicle information</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Add Vehicle"}
        </button>
      </div>

      {/* Add Vehicle Form */}
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 animate-scale-in">
          <h3 className="text-base font-semibold text-foreground mb-5">New Vehicle Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { id: "plate", label: "License Plate", placeholder: "KA-01-XX-0000" },
              { id: "model", label: "Model", placeholder: "Tata Prima" },
              { id: "type", label: "Type", placeholder: "Heavy / Medium / Light" },
              { id: "payload", label: "Max Payload", placeholder: "25 Ton" },
              { id: "odometer", label: "Odometer", placeholder: "0 km" },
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
            <div className="flex items-end">
              <button className="w-full h-11 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer">
                Save Vehicle
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative animate-float-up opacity-0 delay-100">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search vehicles by plate, model, or type..."
          className="h-11 rounded-xl pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:border-[#16a34a] transition-all duration-300"
        />
      </div>

      {/* Vehicle Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">ID</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">License Plate</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Type</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Model</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Payload</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Odometer</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sampleVehicles.map((v, i) => {
                const status = statusConfig[v.status]
                return (
                  <tr
                    key={v.id}
                    className={cn(
                      "group border-b border-border/50 last:border-b-0 transition-colors duration-200 hover:bg-[#f0fdf4]/50",
                      "animate-float-up opacity-0"
                    )}
                    style={{ animationDelay: `${300 + i * 80}ms` }}
                  >
                    <td className="px-6 py-4 text-sm font-mono font-medium text-[#16a34a]">{v.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#f0fdf4] flex items-center justify-center">
                          <Truck className="w-4 h-4 text-[#16a34a]" />
                        </div>
                        <span className="text-sm font-mono font-medium text-foreground">{v.plate}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{v.type}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{v.model}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{v.maxPayload}</td>
                    <td className="px-6 py-4 text-sm font-mono text-muted-foreground">{v.odometer}</td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={cn("text-xs font-medium rounded-full px-3 py-1 border", status.className)}>
                        {status.label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-[#16a34a] hover:border-[#16a34a]/30 transition-all duration-200 cursor-pointer">
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-red-500 hover:border-red-200 transition-all duration-200 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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
