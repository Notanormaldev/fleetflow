"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { Plus, X, Fuel, Route, DollarSign, TrendingUp } from "lucide-react"

interface Expense {
  id: string
  vehicle: string
  type: string
  amount: string
  distance: string
  date: string
}

const sampleExpenses: Expense[] = [
  { id: "EX-001", vehicle: "KA-01-AB-1234", type: "Fuel", amount: "Rs 8,500", distance: "450 km", date: "2026-02-21" },
  { id: "EX-002", vehicle: "MH-02-CD-5678", type: "Toll", amount: "Rs 1,200", distance: "280 km", date: "2026-02-20" },
  { id: "EX-003", vehicle: "TN-03-EF-9012", type: "Fuel", amount: "Rs 3,800", distance: "180 km", date: "2026-02-19" },
  { id: "EX-004", vehicle: "DL-04-GH-3456", type: "Maintenance", amount: "Rs 12,000", distance: "0 km", date: "2026-02-18" },
  { id: "EX-005", vehicle: "GJ-05-IJ-7890", type: "Fuel", amount: "Rs 6,200", distance: "320 km", date: "2026-02-17" },
]

export function ExpenseContent() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="page-transition flex flex-col gap-6">
      <div className="flex items-center justify-between animate-float-up opacity-0">
        <div>
          <h2 className="text-xl font-bold text-foreground">Trip & Expense Logging</h2>
          <p className="text-sm text-muted-foreground mt-1">Track fuel costs, tolls, and trip expenses</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white text-sm font-semibold hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 transition-all duration-300 active:scale-[0.98] cursor-pointer"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Add Expense"}
        </button>
      </div>

      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 animate-scale-in">
          <h3 className="text-base font-semibold text-foreground mb-5">New Expense Entry</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { id: "ex-vehicle", label: "Vehicle", placeholder: "Select vehicle" },
              { id: "ex-type", label: "Expense Type", placeholder: "Fuel / Toll / Other" },
              { id: "ex-amount", label: "Amount", placeholder: "Rs 0" },
              { id: "ex-distance", label: "Distance", placeholder: "0 km" },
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
              Save Expense
            </button>
          </div>
        </div>
      )}

      {/* Cost Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Fuel Cost", value: "Rs 1,24,500", icon: Fuel, trend: "+8.2%" },
          { label: "Total Distance", value: "12,480 km", icon: Route, trend: "+15.3%" },
          { label: "Avg Cost/km", value: "Rs 9.97", icon: DollarSign, trend: "-2.1%" },
          { label: "Monthly Budget", value: "68% Used", icon: TrendingUp, trend: "Rs 1,80,000" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border border-border p-5 hover-lift animate-float-up opacity-0"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <div className="w-9 h-9 rounded-lg bg-[#f0fdf4] flex items-center justify-center">
                <stat.icon className="w-4 h-4 text-[#16a34a]" />
              </div>
            </div>
            <div className="text-xl font-bold text-foreground">{stat.value}</div>
            <div className="text-xs text-[#16a34a] font-medium mt-1">{stat.trend}</div>
          </div>
        ))}
      </div>

      {/* Expense Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden animate-float-up opacity-0 delay-200">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">Recent Expenses</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">ID</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Vehicle</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Type</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Amount</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Distance</th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {sampleExpenses.map((exp, i) => (
                <tr
                  key={exp.id}
                  className={cn(
                    "group border-b border-border/50 last:border-b-0 transition-colors duration-200 hover:bg-[#f0fdf4]/50",
                    "animate-float-up opacity-0"
                  )}
                  style={{ animationDelay: `${300 + i * 80}ms` }}
                >
                  <td className="px-6 py-4 text-sm font-mono font-medium text-[#16a34a]">{exp.id}</td>
                  <td className="px-6 py-4 text-sm font-mono text-foreground">{exp.vehicle}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-xs font-medium px-2.5 py-1 rounded-full",
                      exp.type === "Fuel" ? "bg-[#dcfce7] text-[#16a34a]" :
                      exp.type === "Toll" ? "bg-blue-50 text-blue-600" :
                      "bg-amber-50 text-amber-600"
                    )}>
                      {exp.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{exp.amount}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{exp.distance}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{exp.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
