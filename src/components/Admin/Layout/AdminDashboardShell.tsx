"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"
import { usePathname } from "next/navigation"
import AdminSidebar from "./AdminSidebar"
import AdminHeader from "./AdminHeader"
import { cn } from "@/lib/utils"
import { getAdminRouteMeta } from "@/lib/admin-routes"

type HeaderOverride = { title?: string; subtitle?: string }

type AdminShellContextValue = {
  setHeader: (patch: HeaderOverride) => void
  resetHeader: () => void
}

const AdminShellContext = createContext<AdminShellContextValue | null>(null)

export function useAdminShellHeader() {
  const ctx = useContext(AdminShellContext)
  if (!ctx) {
    throw new Error("useAdminShellHeader must be used within AdminDashboardShell")
  }
  return ctx
}

export default function AdminDashboardShell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const pathname = usePathname()
  const defaults = useMemo(() => getAdminRouteMeta(pathname), [pathname])
  const [override, setOverrideState] = useState<HeaderOverride | null>(null)

  const setHeader = useCallback((patch: HeaderOverride) => {
    setOverrideState((prev) => ({ ...prev, ...patch }))
  }, [])

  const resetHeader = useCallback(() => {
    setOverrideState(null)
  }, [])

  const ctx = useMemo(
    () => ({ setHeader, resetHeader }),
    [setHeader, resetHeader]
  )

  const title = override?.title ?? defaults.pageTitle
  const subtitle = override?.subtitle ?? defaults.pageSubtitle

  return (
    <AdminShellContext.Provider value={ctx}>
      <div className="min-h-screen bg-gray-1 font-satoshi">
        <AdminSidebar />
        <div className="lg:ml-64 transition-all duration-300">
          <AdminHeader title={title} subtitle={subtitle} />
          <main className={cn("p-6", className)}>{children}</main>
        </div>
      </div>
    </AdminShellContext.Provider>
  )
}
