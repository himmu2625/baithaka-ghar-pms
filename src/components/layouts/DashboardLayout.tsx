"use client"

import React, { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Calendar,
  Bed,
  IndianRupee,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  BarChart3,
  Clipboard,
  Shield,
  MapPin,
  Link as LinkIcon,
  UtensilsCrossed,
  PartyPopper,
  Building2,
} from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
}

interface NavItem {
  name: string
  href: string
  icon: React.ElementType
  badge?: number
  description?: string
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, loading, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [propertyData, setPropertyData] = useState<any>(null)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  // Fetch property data
  useEffect(() => {
    const fetchPropertyData = async () => {
      if (user?.propertyId && !propertyData) {
        try {
          const response = await fetch(`/api/properties/${user.propertyId}`)
          if (response.ok) {
            const data = await response.json()
            setPropertyData(data.property)
          }
        } catch (error) {
          console.error("Error fetching property data:", error)
        }
      }
    }

    fetchPropertyData()
  }, [user?.propertyId, propertyData])

  // Navigation items
  const navigation: NavItem[] = user?.propertyId ? [
    {
      name: "Dashboard",
      href: `/dashboard/${user.propertyId}`,
      icon: LayoutDashboard,
      description: "Overview and analytics",
    },
    {
      name: "Bookings",
      href: `/bookings/${user.propertyId}`,
      icon: Calendar,
      description: "Reservation management",
    },
    {
      name: "Rooms & Inventory",
      href: `/inventory/dashboard/${user.propertyId}`,
      icon: Bed,
      description: "Room management",
    },
    {
      name: "Financial Reports",
      href: `/financial/${user.propertyId}`,
      icon: IndianRupee,
      description: "Revenue and payments",
    },
    {
      name: "Analytics",
      href: `/analytics/${user.propertyId}`,
      icon: BarChart3,
      description: "Performance metrics",
    },
    {
      name: "Guest Management",
      href: `/guests/${user.propertyId}`,
      icon: Users,
      description: "Guest profiles",
    },
    {
      name: "Staff Management",
      href: `/staff/${user.propertyId}`,
      icon: Shield,
      description: "Team and permissions",
    },
    {
      name: "Food & Beverage",
      href: `/fb/dashboard/${user.propertyId}`,
      icon: UtensilsCrossed,
      description: "F&B management",
    },
    {
      name: "Events",
      href: `/events/dashboard/${user.propertyId}`,
      icon: PartyPopper,
      description: "Event management",
    },
    {
      name: "Tasks & Reports",
      href: `/tasks/${user.propertyId}`,
      icon: Clipboard,
      description: "Daily operations",
    },
    {
      name: "OTA Management",
      href: `/ota-config/${user.propertyId}`,
      icon: LinkIcon,
      description: "Channel manager",
    },
    {
      name: "Settings",
      href: `/settings/${user.propertyId}`,
      icon: Settings,
      description: "Configuration",
    },
  ] : []

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="h-screen w-full bg-gray-50 flex overflow-hidden">
      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-gradient-to-b from-slate-900 via-blue-900 to-indigo-900 text-white transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-2xl",
          sidebarOpen ? "translate-x-0 w-72" : "-translate-x-full lg:w-20"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-white/20 bg-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Building2 className="h-8 w-8 text-blue-300" />
                {sidebarOpen && (
                  <div>
                    <h1 className="text-xl font-bold">Baithaka GHAR PMS</h1>
                    <p className="text-xs text-blue-200/80">Property Management</p>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Property Info */}
          {propertyData && sidebarOpen && (
            <div className="p-5 border-b border-white/20 bg-white/5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {propertyData.title?.charAt(0)?.toUpperCase() || "P"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {propertyData.title || propertyData.name}
                  </p>
                  <p className="text-xs text-blue-200/80 truncate flex items-center mt-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    {propertyData.address?.city}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href)

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={item.description}
                  className={cn(
                    "group flex items-center rounded-lg transition-all duration-200 p-3",
                    isActive
                      ? "bg-blue-500/20 text-white shadow-lg border border-blue-400/30"
                      : "text-blue-100/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg mr-3",
                    isActive ? "bg-blue-400/20" : "group-hover:bg-white/10"
                  )}>
                    <item.icon className="h-5 w-5" />
                  </div>

                  {sidebarOpen && (
                    <div className="flex-1 min-w-0">
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <Badge className="ml-2 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className="p-5 border-t border-white/20 bg-white/5">
            {sidebarOpen ? (
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {user?.username?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {user?.username}
                    </p>
                    <p className="text-xs text-green-300">Active</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="text-blue-200/80 hover:text-white hover:bg-red-500/20"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="w-full text-blue-200/80 hover:text-white hover:bg-red-500/20"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile menu toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden absolute top-4 left-4 z-10 bg-blue-500 hover:bg-blue-600 text-white shadow-lg"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
