import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"
import { ScrollArea } from "./ui/scroll-area"
import { 
  Home, 
  Building2, 
  FileText, 
  Users, 
  UserCheck, 
  Wrench, 
  Calculator, 
  BarChart3, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  Shield,
  Eye
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Properties", href: "/properties", icon: Building2 },
  { name: "Applications", href: "/applications", icon: FileText },
  { name: "Leases", href: "/leases", icon: Shield },
  { name: "Tenants", href: "/tenants", icon: Users },
  { name: "Owners", href: "/owners", icon: UserCheck },
  { name: "Maintenance", href: "/maintenance", icon: Wrench },
  { name: "Accounting", href: "/accounting", icon: Calculator },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
]

const portals = [
  { name: "Tenant Portal", href: "/tenant-portal", icon: Eye },
  { name: "Owner Portal", href: "/owner-portal", icon: Eye },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <div className={cn(
      "flex flex-col bg-white/80 backdrop-blur-xl border-r border-slate-200/60 dark:bg-slate-900/80 dark:border-slate-700/60 transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex items-center justify-between p-4 border-b border-slate-200/60 dark:border-slate-700/60">
        {!collapsed && (
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            PropertyHub
          </h1>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link key={item.name} to={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 transition-all duration-200",
                    collapsed && "px-2",
                    isActive && "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && <span>{item.name}</span>}
                </Button>
              </Link>
            )
          })}
        </nav>

        {!collapsed && (
          <div className="mt-8">
            <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Portals
            </h3>
            <nav className="space-y-2">
              {portals.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link key={item.name} to={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={cn(
                        "w-full justify-start gap-3 transition-all duration-200",
                        isActive && "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg"
                      )}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      <span>{item.name}</span>
                    </Button>
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </ScrollArea>
    </div>
  )
}