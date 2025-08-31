import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { adminStats } from "@/lib/mock-data"

export default function AdminDashboard() {
  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <div className="flex gap-2">
            <Link href="/admin/products" className="underline">
              Products
            </Link>
            <Link href="/admin/orders" className="underline">
              Orders
            </Link>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          <StatCard title="Sales (₹)" value={adminStats.sales.toLocaleString()} />
          <StatCard title="Orders" value={adminStats.orders.toLocaleString()} />
          <StatCard title="Products" value={adminStats.products.toString()} />
          <StatCard title="Customers" value={adminStats.customers.toLocaleString()} />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-slate-600">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  )
}
