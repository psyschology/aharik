import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { categories, testimonials } from "@/lib/mock-data"

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-sky-50">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
            <div className="space-y-4">
              <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                Taste of home, anywhere.
              </h1>
              <p className="text-pretty text-slate-600">
                Aharik brings authentic Indian freeze-dried meals to students and expats across the world—ready in
                minutes, comforting for days.
              </p>
              <div className="flex items-center gap-3">
                <Link href="/products">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Shop now</Button>
                </Link>
                <a href="#why">
                  <Button variant="outline">Why Aharik</Button>
                </a>
              </div>
            </div>
            <div className="relative">
              {/* Use the Source URL for the brand graphic */}
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10sn5l67j4b-21819-X598dVfqKNPZnDs2IdAEMN2rmQZPqz.jpeg"
                alt="Aharik brand graphic"
                className="mx-auto h-48 w-48 rounded-md object-cover shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 text-xl font-semibold">Shop by category</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {categories.map((c) => (
                <Link key={c.key} href="/products" className="group">
                  <Card>
                    <CardContent className="p-0">
                      <img
                        src={c.image || "/placeholder.svg?height=144&width=288&query=category%20image"}
                        alt={c.label}
                        className="h-36 w-full rounded-t-md object-cover transition-all group-hover:brightness-95"
                      />
                      <div className="p-4">
                        <p className="font-medium">{c.label}</p>
                        <p className="text-sm text-slate-600">Quick, tasty, and authentic</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why / Story */}
        <section id="why" className="bg-emerald-50 py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold">Why Aharik</h3>
              <p className="mt-2 text-sm text-slate-700">
                Real spices, real ingredients, real comfort. Freeze-dried to lock in flavor, ready in minutes.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">For life abroad</h3>
              <p className="mt-2 text-sm text-slate-700">
                From lectures to late-night study sessions—your favorite Indian meals are one kettle away.
              </p>
            </div>
            <div id="story">
              <h3 className="text-lg font-semibold">Our story</h3>
              <p className="mt-2 text-sm text-slate-700">
                Started by Indian expats who missed home-cooked taste, built for students and travelers everywhere.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-6 text-xl font-semibold">Loved by students & expats</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <Card key={i}>
                  <CardContent className="space-y-3 p-4">
                    <p className="text-pretty text-sm text-slate-700">“{t.text}”</p>
                    <p className="text-xs font-medium text-slate-500">{t.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
