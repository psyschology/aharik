"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"

export default function CartPage() {
  const { lines, total, setQty, remove } = useCart()

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="text-2xl font-semibold">Your Cart</h1>

        {lines.length === 0 ? (
          <div className="mt-8">
            <p className="text-slate-600">Your cart is empty.</p>
            <Link href="/products" className="mt-4 inline-block">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="space-y-4 md:col-span-2">
              {lines.map((l) => (
                <div key={l.id} className="flex items-center gap-4 rounded-md border p-4">
                  <img
                    src={l.image || "/placeholder.svg?height=64&width=64&query=cart%20item"}
                    alt={l.name}
                    className="h-16 w-16 rounded object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{l.name}</p>
                    <p className="text-sm text-slate-600">₹{l.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="sr-only" htmlFor={`qty-${l.id}`}>
                      Quantity
                    </label>
                    <Input
                      id={`qty-${l.id}`}
                      type="number"
                      min={1}
                      className="w-20"
                      value={l.qty}
                      onChange={(e) => setQty(l.id, Number(e.target.value || 1))}
                    />
                    <Button variant="outline" onClick={() => remove(l.id)}>
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <aside className="space-y-3 rounded-md border p-4">
              <p className="text-sm text-slate-600">Subtotal</p>
              <p className="text-2xl font-semibold">₹{total}</p>
              <Link href="/checkout">
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Checkout</Button>
              </Link>
              <p className="text-xs text-slate-500">Taxes and shipping calculated at checkout.</p>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
