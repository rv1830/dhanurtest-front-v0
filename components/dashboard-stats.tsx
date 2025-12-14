interface DashboardStatsProps {
  stats: Array<{
    label: string
    value: string | number
    change?: string
    trend?: "up" | "down"
  }>
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <div key={index} className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">{stat.label}</p>
          <p className="mt-2 text-3xl font-bold">{stat.value}</p>
          {stat.change && (
            <p
              className={`mt-2 text-sm ${stat.trend === "up" ? "text-green-500" : stat.trend === "down" ? "text-red-500" : "text-muted-foreground"}`}
            >
              {stat.change}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
