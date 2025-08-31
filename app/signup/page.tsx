"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SignupPage() {
  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4">
        <h1 className="mb-6 text-center text-2xl font-semibold">Create account</h1>
        <div className="space-y-4 rounded-md border p-4">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" placeholder="Ananya Sharma" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>
          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Create account</Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
