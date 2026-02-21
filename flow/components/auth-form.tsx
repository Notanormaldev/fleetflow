"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RoleCard } from "@/components/role-card"
import { Eye, EyeOff, ArrowRight, UserPlus, LogIn } from "lucide-react"

type AuthMode = "login" | "register"
type Role = "manager" | "dispatcher" | "admin"

interface AuthFormProps {
  onAuthenticated?: () => void
}

export function AuthForm({ onAuthenticated }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>("login")
  const [role, setRole] = useState<Role>("manager")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("admin@fleetflow.io")
  const [password, setPassword] = useState("demo1234")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onAuthenticated?.()
    }, 1500)
  }

  return (
    <div className="w-full max-w-md">
      {/* Mode Toggle */}
      <div className="flex items-center gap-1 p-1 bg-muted rounded-xl mb-4">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer ${
            mode === "login"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <LogIn className="w-4 h-4" />
          Sign In
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer ${
            mode === "register"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <UserPlus className="w-4 h-4" />
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* Role Selection */}
        <div className="flex flex-col gap-2">
          <Label className="text-xs font-medium text-foreground">Select Role</Label>
          <div className="grid grid-cols-3 gap-2">
            {(["manager", "dispatcher", "admin"] as Role[]).map((r, i) => (
              <div
                key={r}
                className="animate-float-up opacity-0"
                style={{ animationDelay: `${(i + 1) * 100}ms` }}
              >
                <RoleCard
                  role={r}
                  selected={role === r}
                  onClick={() => setRole(r)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Name field (register only) */}
        {mode === "register" && (
          <div className="flex flex-col gap-1.5 animate-float-up opacity-0">
            <Label htmlFor="name" className="text-xs font-medium text-foreground">
              Full Name
            </Label>
            <div className="relative input-glow rounded-xl transition-all duration-300">
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                className="h-10 rounded-xl border-border bg-card pl-4 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:border-[#16a34a] transition-all duration-300"
              />
            </div>
          </div>
        )}

        {/* Email Field */}
        <div className="flex flex-col gap-1.5 animate-float-up opacity-0 delay-200">
          <Label htmlFor="email" className="text-xs font-medium text-foreground">
            Email Address
          </Label>
          <div className="relative input-glow rounded-xl transition-all duration-300">
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="h-10 rounded-xl border-border bg-card pl-4 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:border-[#16a34a] transition-all duration-300"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5 animate-float-up opacity-0 delay-300">
          <Label htmlFor="password" className="text-xs font-medium text-foreground">
            Password
          </Label>
          <div className="relative input-glow rounded-xl transition-all duration-300">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="h-10 rounded-xl border-border bg-card pl-4 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:border-[#16a34a] transition-all duration-300"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember me & Forgot password */}
        {mode === "login" && (
          <div className="flex items-center justify-between animate-float-up opacity-0 delay-400">
            <div className="flex items-center gap-2">
              <Checkbox id="remember" className="data-[state=checked]:bg-[#16a34a] data-[state=checked]:border-[#16a34a]" />
              <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                Remember me
              </Label>
            </div>
            <button type="button" className="text-sm text-[#16a34a] hover:text-[#15803d] font-medium transition-colors duration-200 cursor-pointer">
              Forgot password?
            </button>
          </div>
        )}

        {/* Submit Button */}
        <div className="animate-float-up opacity-0 delay-500">
          <button
            type="submit"
            disabled={isLoading}
            className="group w-full h-10 rounded-xl bg-[#16a34a] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:bg-[#15803d] hover:shadow-lg hover:shadow-[#16a34a]/20 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {mode === "login" ? "Sign In" : "Create Account"}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  )
}
