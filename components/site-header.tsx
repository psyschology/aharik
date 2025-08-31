"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/hooks/use-cart"

const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/admin", label: "Admin" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { count } = useCart()

  return (
    <header className="border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10sn5l67j4b-21819-X598dVfqKNPZnDs2IdAEMN2rmQZPqz.jpeg"
            alt="Aharik logo"
            className="h-8 w-8 rounded-sm object-cover"
          />
          <span className="font-semibold tracking-tight">Aharik</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm text-slate-700 transition-colors hover:text-slate-900",
                pathname === item.href && "text-slate-900 font-medium",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/cart" className="relative">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <ShoppingCart className="h-4 w-4" />
              Cart
              {count > 0 && (
                <span className="ml-1 rounded bg-amber-500 px-1.5 py-0.5 text-xs font-medium text-white">{count}</span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
