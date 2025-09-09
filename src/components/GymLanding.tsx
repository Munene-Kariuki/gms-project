import React from "react"
import { useState } from "react"

// Pure React Button Component
const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }> = ({
  children,
  className = "",
  ...props
}) => (
  <button
    className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${className}`}
    {...props}
  >
    {children}
  </button>
)

// Pure React Card Components
const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`rounded-lg border shadow-sm ${className}`}>{children}</div>
)

const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>
)

const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>
)

const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <p className={`text-sm ${className}`}>{children}</p>
)

const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
)

// Pure React Input Component
const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className = "", ...props }) => (
  <input
    className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm placeholder:opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
)

// Pure React Label Component
const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement> & { children: React.ReactNode }> = ({
  children,
  className = "",
  ...props
}) => (
  <label className={`text-sm font-medium leading-none ${className}`} {...props}>
    {children}
  </label>
)

// Icons as pure React components
const Zap: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" />
  </svg>
)

const Shield: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path d="M12,22s8-4 8-10V5l-8-3L4,5v7C4,18 12,22 12,22z" />
  </svg>
)

const Users: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const ChevronRight: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <polyline points="9,18 15,12 9,6" />
  </svg>
)

const Eye: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const EyeOff: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
)

interface LoginData {
  username: string
  password: string
}

const GymLanding: React.FC = () => {
  const [loginData, setLoginData] = useState<LoginData>({
    username: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [swipeProgress, setSwipeProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const handleInputChange = (field: keyof LoginData, value: string) => {
    setLoginData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login submitted:", loginData)
    // Handle login logic here
  }

  const handleSwipeStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true)
  }

  const handleSwipeMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    const progress = Math.min(Math.max((clientX - rect.left - 30) / (rect.width - 60), 0), 1)
    setSwipeProgress(progress)

    if (progress > 0.8) {
      // Navigate to register page
      window.location.href = "/register"
      setSwipeProgress(1)
      setIsDragging(false)
    }
  }

  const handleSwipeEnd = () => {
    if (swipeProgress < 0.8) {
      setSwipeProgress(0)
    }
    setIsDragging(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-3">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(120,119,198,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(120,119,198,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-cyan-500 opacity-10 rounded-full blur-xl animate-pulse" />
      <div
        className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500 opacity-10 rounded-full blur-xl animate-pulse"
        style={{ animationDelay: "1000ms" }}
      />
      <div
        className="absolute top-1/2 left-10 w-24 h-24 bg-blue-500 opacity-10 rounded-full blur-xl animate-pulse"
        style={{ animationDelay: "500ms" }}
      />

      <div className="relative w-full max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg shadow-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              GymApp
            </h1>
          </div>
          <p className="text-slate-400 text-lg mb-2">Welcome to the Future of Fitness</p>
          <p className="text-slate-500 text-sm">Sign in to access your digital gym experience</p>
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <Shield className="h-3 w-3 text-cyan-400" />
              <span>Secure Login</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3 text-purple-400" />
              <span>Community Access</span>
            </div>
          </div>
        </div>

        <Card className="bg-slate-800 bg-opacity-50 border-slate-700 border-opacity-50 backdrop-blur-xl shadow-2xl mb-6">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl text-white">Sign In</CardTitle>
            <CardDescription className="text-slate-400 text-sm">Access your fitness dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Login Form */}
              <div className="space-y-4">
                <div className="relative">
                  <Input
                    id="username"
                    value={loginData.username}
                    onChange={(e) => handleInputChange("username", e.target.value)}
                    placeholder="type here"
                    className="bg-slate-900 bg-opacity-50 border-slate-600 text-white placeholder:text-slate-400 h-12 focus:border-cyan-500 focus:ring-cyan-500 pt-6 pb-2"
                    style={{
                      borderTopLeftRadius: "1.5rem",
                      borderBottomRightRadius: "1.5rem",
                      borderTopRightRadius: "0",
                      borderBottomLeftRadius: "0",
                    }}
                    required
                  />
                  <Label
                    htmlFor="username"
                    className="absolute left-3 top-0 transform -translate-y-1/2 bg-slate-800 bg-opacity-50 px-2 text-xs text-slate-300 font-medium"
                    style={{
                      borderTopLeftRadius: "0.5rem",
                      borderBottomRightRadius: "0.5rem",
                      borderTopRightRadius: "0",
                      borderBottomLeftRadius: "0",
                    }}
                  >
                    Username
                  </Label>
                </div>

                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    placeholder="type here"
                    className="bg-slate-900 bg-opacity-50 border-slate-600 text-white placeholder:text-slate-400 h-12 focus:border-cyan-500 focus:ring-cyan-500 pt-6 pb-2 pr-12"
                    style={{
                      borderTopLeftRadius: "1.5rem",
                      borderBottomRightRadius: "1.5rem",
                      borderTopRightRadius: "0",
                      borderBottomLeftRadius: "0",
                    }}
                    required
                  />
                  <Label
                    htmlFor="password"
                    className="absolute left-3 top-0 transform -translate-y-1/2 bg-slate-800 bg-opacity-50 px-2 text-xs text-slate-300 font-medium"
                    style={{
                      borderTopLeftRadius: "0.5rem",
                      borderBottomRightRadius: "0.5rem",
                      borderTopRightRadius: "0",
                      borderBottomLeftRadius: "0",
                    }}
                  >
                    Password
                  </Label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold py-3 text-base rounded-lg shadow-lg transition-all duration-300"
                style={{
                  boxShadow: "0 10px 25px rgba(6, 182, 212, 0.25)",
                }}
              >
                <Zap className="mr-2 h-4 w-4" />
                Sign In
              </Button>

              {/* Forgot Password Link */}
              <div className="text-center">
                <button
                  type="button"
                  className="text-sm text-slate-400 hover:text-cyan-400 transition-colors underline"
                >
                  Forgot your password?
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Swipe to Register Button */}
        <div className="relative">
          <div
            className="relative w-full h-14 bg-slate-800 rounded-full border border-slate-600 overflow-hidden cursor-pointer select-none"
            onMouseDown={handleSwipeStart}
            onMouseMove={handleSwipeMove}
            onMouseUp={handleSwipeEnd}
            onMouseLeave={handleSwipeEnd}
            onTouchStart={handleSwipeStart}
            onTouchMove={handleSwipeMove}
            onTouchEnd={handleSwipeEnd}
          >
            {/* Background Progress */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-20 transition-all duration-200"
              style={{ width: `${swipeProgress * 100}%` }}
            />

            {/* Swipe Circle */}
            <div
              className="absolute top-1 left-1 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 z-10"
              style={{
                transform: `translateX(${swipeProgress * (100 - 12)}px)`,
                background: swipeProgress > 0.8 ? "linear-gradient(to right, #06b6d4, #8b5cf6)" : "white",
              }}
            >
              <ChevronRight
                className={`h-5 w-5 transition-colors duration-200 ${
                  swipeProgress > 0.8 ? "text-white" : "text-slate-600"
                }`}
              />
            </div>

            {/* Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-slate-300 font-medium text-sm">
                {swipeProgress > 0.8 ? "Release to Register" : "Swipe to Register"}
              </span>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 mt-2">Swipe right to create a new account</p>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-slate-500 text-xs">
          <p>Powered by blockchain technology • Secure • Future-ready</p>
        </div>
      </div>
    </div>
  )
}

export default GymLanding
