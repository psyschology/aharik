import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <p className="font-semibold">Aharik</p>
          <p className="text-sm text-slate-600">Authentic Indian freeze-dried meals for students and expats abroad.</p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Explore</p>
          <ul className="text-sm text-slate-600">
            <li>
              <Link href="/products" className="hover:text-slate-900">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-slate-900">
                Checkout
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-slate-900">
                Admin
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">Company</p>
          <ul className="text-sm text-slate-600">
            <li>
              <a href="#why" className="hover:text-slate-900">
                Why Aharik
              </a>
            </li>
            <li>
              <a href="#story" className="hover:text-slate-900">
                Our Story
              </a>
            </li>
            <li>
              <Link href="/login" className="hover:text-slate-900">
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-slate-50 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Aharik. All rights reserved.
      </div>
    </footer>
  )
}
