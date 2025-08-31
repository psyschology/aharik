"use client"

import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import type { Product } from "@/lib/mock-data"
import { toast } from "@/hooks/use-toast"

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <img
          src={product.image || "/placeholder.svg?height=160&width=320&query=product%20image"}
          alt={product.name}
          className="h-40 w-full rounded-md object-cover"
        />
        <div className="text-sm text-slate-600">{product.category}</div>
        <div className="font-semibold">₹{product.price}</div>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-2">
        <Link href={`/products/${product.slug}`}>
          <Button variant="outline" size="sm">
            View
          </Button>
        </Link>
        <Button
          size="sm"
          className="bg-emerald-600 hover:bg-emerald-700"
          onClick={() => {
            add(
              { id: product.id, name: product.name, price: product.price, image: product.image, slug: product.slug },
              1,
            )
            toast({ title: "Added to cart", description: product.name })
          }}
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
