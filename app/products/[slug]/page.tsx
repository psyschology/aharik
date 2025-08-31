import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { products } from "@/lib/mock-data"
import { AddToCartButton } from "./parts"

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug)
  if (!product) return notFound()

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <img
              src={product.image || "/placeholder.svg?height=288&width=576&query=detail%20image"}
              alt={product.name}
              className="h-72 w-full rounded-md object-cover"
            />
          </div>
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold">{product.name}</h1>
            <div className="text-sm text-slate-600">{product.category}</div>
            <div className="text-lg font-semibold">₹{product.price}</div>
            <p className="text-pretty text-slate-700">{product.description}</p>
            <AddToCartButton product={product} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-2 font-semibold">Ingredients</h3>
                <ul className="list-disc pl-5 text-sm text-slate-700">
                  {product.ingredients.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">Nutrition (per serve)</h3>
                <ul className="text-sm text-slate-700">
                  <li>Calories: {product.nutrition.calories}</li>
                  <li>Protein: {product.nutrition.protein}g</li>
                  <li>Carbs: {product.nutrition.carbs}g</li>
                  <li>Fat: {product.nutrition.fat}g</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
