"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import type { Product } from "@/lib/mock-data"
import { toast } from "@/hooks/use-toast"

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <Button
      className="bg-emerald-600 hover:bg-emerald-700"
      onClick={() => {
        add({ id: product.id, name: product.name, price: product.price, image: product.image, slug: product.slug }, 1)
        toast({ title: "Added to cart", description: product.name })
      }}
    >
      Add to Cart
    </Button>
  )
}
