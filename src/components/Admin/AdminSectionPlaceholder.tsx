import type { ReactNode } from "react"

export default function AdminSectionPlaceholder({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <div className="max-w-3xl">
      <div className="rounded-xl border border-dashed border-gray-3 bg-white p-8 shadow-1">
        <h2 className="text-lg font-semibold text-dark">{title}</h2>
        {description ? (
          <p className="mt-2 text-sm text-dark-3">{description}</p>
        ) : null}
        <p className="mt-4 text-sm text-dark-4">
          This route is wired in the admin shell. Replace this placeholder with your
          UI and data fetching.
        </p>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </div>
  )
}
