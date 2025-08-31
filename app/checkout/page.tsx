"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/hooks/use-cart"
import { useRouter } from "next/navigation"
import { toast } from "@/hooks/use-toast"

export default function CheckoutPage() {
  const { lines, total, clear } = useCart()
  const router = useRouter()

  const placeOrder = () => {
    clear()
    toast({ title: "Order placed", description: "Thank you for your purchase!" })
    router.push("/")
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="text-2xl font-semibold">Checkout</h1>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
          <form className="space-y-6 md:col-span-2">
            <section className="space-y-3 rounded-md border p-4">
              <h2 className="font-semibold">Shipping Address</h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div>
                  <Label htmlFor="first">First name</Label>
                  <Input id="first" placeholder="Ananya" />
                </div>
                <div>
                  <Label htmlFor="last">Last name</Label>
                  <Input id="last" placeholder="Sharma" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 King St" />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Toronto" />
                </div>
                <div>
                  <Label htmlFor="zip">ZIP / Postal code</Label>
                  <Input id="zip" placeholder="M5H 2N2" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" placeholder="Canada" />
                </div>
              </div>
            </section>

            <section className="space-y-3 rounded-md border p-4">
              <h2 className="font-semibold">Payment</h2>
              <RadioGroup defaultValue="card">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card">Credit/Debit Card (dummy)</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="cod" id="cod" />
                  <Label htmlFor="cod">Cash on Delivery</Label>
                </div>
              </RadioGroup>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div>
                  <Label htmlFor="cc">Card number</Label>
                  <Input id="cc" placeholder="4242 4242 4242 4242" />
                </div>
                <div>
                  <Label htmlFor="name">Name on card</Label>
                  <Input id="name" placeholder="A Sharma" />
                </div>
                <div>
                  <Label htmlFor="exp">Expiry</Label>
                  <Input id="exp" placeholder="12/28" />
                </div>
                <div>
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
            </section>

            <Button type="button" className="bg-emerald-600 hover:bg-emerald-700" onClick={placeOrder}>
              Place Order
            </Button>
          </form>

          <aside className="space-y-3 rounded-md border p-4">
            <h2 className="font-semibold">Order Summary</h2>
            <ul className="divide-y">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center justify-between py-3 text-sm">
                  <span>
                    {l.name} × {l.qty}
                  </span>
                  <span>₹{l.qty * l.price}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t pt-3 font-semibold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
