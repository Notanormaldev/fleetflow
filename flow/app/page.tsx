"use client"

import { useState } from "react"
import { FleetIllustration } from "@/components/fleet-illustration"
import { AuthForm } from "@/components/auth-form"
import { DashboardShell } from "@/components/dashboard-shell"
import { Truck } from "lucide-react"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (isAuthenticated) {
    return <DashboardShell />
  }

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden bg-gradient-to-br from-[#f0fdf4] via-[#fafbfc] to-[#dcfce7]">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#16a34a" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center w-full px-12">
          {/* Branding */}
          <div className="text-center mb-8 animate-float-up opacity-0">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#16a34a] flex items-center justify-center shadow-lg shadow-[#16a34a]/20">
                <Truck className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-3xl font-bold text-foreground tracking-tight">Fleet</span>
                <span className="text-3xl font-bold text-[#16a34a] tracking-tight">Flow</span>
              </div>
            </div>
            <p className="text-muted-foreground text-base font-medium max-w-md text-balance">
              Smart Fleet & Logistics Management System
            </p>
          </div>

          {/* Illustration */}
          <div className="w-full max-w-xl animate-float-up opacity-0 delay-200">
            <FleetIllustration />
          </div>

          {/* Bottom trust indicators */}
          <div className="mt-8 flex items-center gap-6 animate-float-up opacity-0 delay-500">
            {[
              { value: "10K+", label: "Vehicles Tracked" },
              { value: "99.9%", label: "Uptime" },
              { value: "500+", label: "Companies" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-lg font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="flex-1 flex items-center justify-center px-6 lg:px-12 overflow-hidden">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-5 animate-float-up opacity-0">
            <div className="w-9 h-9 rounded-xl bg-[#16a34a] flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-foreground tracking-tight">Fleet</span>
              <span className="text-xl font-bold text-[#16a34a] tracking-tight">Flow</span>
            </div>
          </div>

          {/* Welcome text */}
          <div className="mb-3">
            <h1 className="text-xl font-bold text-foreground animate-float-up opacity-0 text-pretty">
              Welcome back
            </h1>
            <p className="text-muted-foreground text-sm mt-1 animate-float-up opacity-0 delay-100">
              Sign in to manage your fleet operations
            </p>
          </div>

          {/* Demo credentials banner */}
          <div className="mb-3 animate-float-up opacity-0 delay-100">
            <div className="rounded-lg bg-secondary border border-[#16a34a]/20 px-3 py-2 flex flex-col gap-0.5">
              <span className="text-[10px] font-semibold text-secondary-foreground">Demo Credentials</span>
              <span className="text-[10px] text-muted-foreground">
                Email: <span className="font-mono font-medium text-foreground">admin@fleetflow.io</span> &nbsp;|&nbsp; Password: <span className="font-mono font-medium text-foreground">demo1234</span>
              </span>
            </div>
          </div>

          {/* Floating form card */}
          <div className="animate-float-up opacity-0 delay-200">
            <div className="bg-card rounded-2xl border border-border p-5 shadow-xl shadow-[#16a34a]/[0.03] hover:shadow-2xl hover:shadow-[#16a34a]/[0.06] transition-shadow duration-500">
              <AuthForm onAuthenticated={() => setIsAuthenticated(true)} />
            </div>
          </div>

          {/* Demo access */}
          <div className="mt-4 text-center animate-float-up opacity-0 delay-600">
            <button
              onClick={() => setIsAuthenticated(true)}
              className="group text-sm text-muted-foreground hover:text-[#16a34a] transition-colors duration-200 cursor-pointer"
            >
              Skip to dashboard demo
              <span className="inline-block ml-1 transition-transform duration-200 group-hover:translate-x-1">
                {"->"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
