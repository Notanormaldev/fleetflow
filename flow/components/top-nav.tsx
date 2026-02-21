"use client"

import { Search, Bell, Filter, Users } from "lucide-react"
import { Input } from "@/components/ui/input"

interface TopNavProps {
  pageTitle: string
}

export function TopNav({ pageTitle }: TopNavProps) {
  return (
    <header className="h-16 border-b border-border bg-card/80 glass sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-foreground">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search fleet..."
            className="w-64 h-9 rounded-xl pl-9 bg-muted border-none text-sm placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:bg-card focus-visible:border-border transition-all duration-300"
          />
        </div>

        {/* Filter */}
        <button className="w-9 h-9 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[#16a34a]/30 transition-all duration-200 cursor-pointer">
          <Filter className="w-4 h-4" />
        </button>

        {/* Group */}
        <button className="w-9 h-9 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[#16a34a]/30 transition-all duration-200 cursor-pointer">
          <Users className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[#16a34a]/30 transition-all duration-200 cursor-pointer">
          <Bell className="w-4 h-4" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#16a34a] rounded-full flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">3</span>
          </div>
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-[#16a34a] flex items-center justify-center cursor-pointer hover:shadow-md hover:shadow-[#16a34a]/20 transition-all duration-200">
          <span className="text-sm font-bold text-white">JD</span>
        </div>
      </div>
    </header>
  )
}
