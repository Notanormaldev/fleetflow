"use client"

export function FleetIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#16a34a]/5 animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-[#22c55e]/8 animate-pulse-soft delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#16a34a]/3 animate-pulse-soft delay-500" />
      </div>

      {/* Main truck SVG illustration */}
      <svg
        viewBox="0 0 600 400"
        className="w-full max-w-lg relative z-10 animate-float-card"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Road */}
        <rect x="0" y="300" width="600" height="40" rx="8" fill="#f1f5f9" />
        <g className="animate-road-line">
          <rect x="30" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="100" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="170" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="240" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="310" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="380" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="450" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="520" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="590" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
          <rect x="660" y="318" width="40" height="4" rx="2" fill="#e2e8f0" />
        </g>

        {/* Truck body */}
        <rect x="120" y="200" width="240" height="100" rx="12" fill="#16a34a" opacity="0.9" />
        <rect x="124" y="204" width="232" height="92" rx="10" fill="#22c55e" opacity="0.3" />
        
        {/* FleetFlow logo on truck */}
        <text x="180" y="260" fill="white" fontSize="22" fontWeight="700" fontFamily="sans-serif">FleetFlow</text>
        
        {/* Cab */}
        <path d="M360 220 L420 220 L440 260 L440 300 L360 300 Z" fill="#15803d" rx="8" />
        <rect x="370" y="230" width="40" height="30" rx="6" fill="#dcfce7" opacity="0.7" />
        
        {/* Wheels */}
        <circle cx="180" cy="300" r="24" fill="#1a1a2e" />
        <circle cx="180" cy="300" r="12" fill="#64748b" />
        <circle cx="180" cy="300" r="4" fill="#1a1a2e" />
        
        <circle cx="320" cy="300" r="24" fill="#1a1a2e" />
        <circle cx="320" cy="300" r="12" fill="#64748b" />
        <circle cx="320" cy="300" r="4" fill="#1a1a2e" />
        
        <circle cx="420" cy="300" r="24" fill="#1a1a2e" />
        <circle cx="420" cy="300" r="12" fill="#64748b" />
        <circle cx="420" cy="300" r="4" fill="#1a1a2e" />

        {/* GPS pin */}
        <g className="animate-float-card" style={{ animationDelay: '1s' }}>
          <path d="M300 120 C300 90 330 70 350 90 C370 110 350 140 300 170 C250 140 230 110 250 90 C270 70 300 90 300 120 Z" fill="#16a34a" opacity="0.8" />
          <circle cx="300" cy="110" r="10" fill="white" />
        </g>

        {/* Signal waves from GPS */}
        <circle cx="300" cy="100" r="20" fill="none" stroke="#16a34a" strokeWidth="1.5" opacity="0.3" className="animate-pulse-soft" />
        <circle cx="300" cy="100" r="35" fill="none" stroke="#16a34a" strokeWidth="1" opacity="0.2" className="animate-pulse-soft delay-200" />
        <circle cx="300" cy="100" r="50" fill="none" stroke="#16a34a" strokeWidth="0.5" opacity="0.1" className="animate-pulse-soft delay-400" />
        
        {/* Small delivery box icons */}
        <rect x="480" y="240" width="40" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
        <line x1="480" y1="255" x2="520" y2="255" stroke="#16a34a" strokeWidth="1" />
        <line x1="500" y1="240" x2="500" y2="255" stroke="#16a34a" strokeWidth="1" />
        
        <rect x="60" y="250" width="36" height="30" rx="5" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1.5" />
        <line x1="60" y1="263" x2="96" y2="263" stroke="#22c55e" strokeWidth="1" />
        <line x1="78" y1="250" x2="78" y2="263" stroke="#22c55e" strokeWidth="1" />

        {/* Warehouse silhouette in background */}
        <rect x="490" y="180" width="80" height="120" rx="4" fill="#f1f5f9" />
        <rect x="500" y="200" width="20" height="20" rx="2" fill="#e2e8f0" />
        <rect x="540" y="200" width="20" height="20" rx="2" fill="#e2e8f0" />
        <rect x="500" y="240" width="20" height="20" rx="2" fill="#e2e8f0" />
        <rect x="540" y="240" width="20" height="20" rx="2" fill="#e2e8f0" />
        <rect x="515" y="270" width="30" height="30" rx="2" fill="#e2e8f0" />
        
        {/* Small house */}
        <rect x="20" y="220" width="30" height="30" rx="3" fill="#f1f5f9" />
        <polygon points="15,220 35,195 55,220" fill="#e2e8f0" />
      </svg>

      {/* Floating stat cards */}
      <div className="absolute top-8 right-8 animate-float-up delay-300 opacity-0">
        <div className="glass rounded-xl px-4 py-3 shadow-lg">
          <div className="text-xs text-muted-foreground font-medium">Active Fleet</div>
          <div className="text-lg font-bold text-foreground">247</div>
          <div className="text-xs text-[#16a34a] font-medium">+12% this week</div>
        </div>
      </div>

      <div className="absolute bottom-20 left-8 animate-float-up delay-500 opacity-0">
        <div className="glass rounded-xl px-4 py-3 shadow-lg">
          <div className="text-xs text-muted-foreground font-medium">On Route</div>
          <div className="text-lg font-bold text-foreground">183</div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse-soft" />
            <span className="text-xs text-muted-foreground">Live tracking</span>
          </div>
        </div>
      </div>

      <div className="absolute top-24 left-12 animate-float-up delay-700 opacity-0">
        <div className="glass rounded-xl px-4 py-3 shadow-lg">
          <div className="text-xs text-muted-foreground font-medium">Deliveries Today</div>
          <div className="text-lg font-bold text-foreground">1,429</div>
          <div className="w-full bg-[#e2e8f0] rounded-full h-1.5 mt-1">
            <div className="bg-[#16a34a] h-1.5 rounded-full" style={{ width: '78%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
