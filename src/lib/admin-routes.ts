import type { LucideIcon } from "lucide-react"
import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Package,
  Users,
  Settings,
} from "lucide-react"

export type AdminNavItem = {
  title: string
  href: string
  icon: LucideIcon
  description: string
  /** Default page heading when no override is set */
  pageTitle: string
  pageSubtitle?: string
}

export const ADMIN_BASE_PATH = "/admin"

export const adminNavItems: AdminNavItem[] = [
  {
    title: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
    description: "Dashboard overview",
    pageTitle: "Dashboard",
    pageSubtitle: "Store overview and key metrics",
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
    description: "Sales & performance analytics",
    pageTitle: "Analytics",
    pageSubtitle: "Sales trends and performance",
  },
  {
    title: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
    description: "Manage orders",
    pageTitle: "Orders",
    pageSubtitle: "Review and fulfill customer orders",
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: Package,
    description: "Product management",
    pageTitle: "Products",
    pageSubtitle: "Catalog and inventory",
  },
  {
    title: "Customers",
    href: "/admin/customers",
    icon: Users,
    description: "Customer management",
    pageTitle: "Customers",
    pageSubtitle: "Accounts and activity",
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
    description: "System settings",
    pageTitle: "Settings",
    pageSubtitle: "Store and admin preferences",
  },
]

export function getAdminRouteMeta(pathname: string | null): {
  pageTitle: string
  pageSubtitle?: string
} {
  if (!pathname) {
    return { pageTitle: "Admin" }
  }
  const normalized =
    pathname.endsWith("/") && pathname !== "/"
      ? pathname.slice(0, -1)
      : pathname

  const item = adminNavItems.find(
    (nav) =>
      normalized === nav.href ||
      (nav.href !== "/admin" && normalized.startsWith(`${nav.href}/`))
  )
  if (item) {
    return {
      pageTitle: item.pageTitle,
      pageSubtitle: item.pageSubtitle,
    }
  }
  return { pageTitle: "Admin" }
}
