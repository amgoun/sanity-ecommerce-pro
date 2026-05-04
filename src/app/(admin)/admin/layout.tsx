import AdminDashboardShell from "@/components/Admin/Layout/AdminDashboardShell"

/**
 * Base layout for all `/admin/*` routes: sidebar, header, and main content area.
 * Add new sections under `src/app/(admin)/admin/<segment>/page.tsx`.
 */
export default function AdminRoutesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminDashboardShell>{children}</AdminDashboardShell>
}
