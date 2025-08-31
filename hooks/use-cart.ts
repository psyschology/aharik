"use client"

import useSWR from "swr"
import { useMemo } from "react"

export type CartLine = {
  id: string
  name: string
  slug: string
  price: number
  image: string
  qty: number
}

type CartData = CartLine[]

const KEY = "aharik-cart-v1"

const load = (): CartData => {
  if (typeof window === "undefined") return []
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]")
  } catch {
    return []
  }
}

const save = (data: CartData) => {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function useCart() {
  const { data, mutate } = useSWR<CartData>(KEY, load, { fallbackData: [] })

  const count = useMemo(() => (data ?? []).reduce((sum, l) => sum + l.qty, 0), [data])
  const total = useMemo(() => (data ?? []).reduce((sum, l) => sum + l.qty * l.price, 0), [data])

  const add = (item: Omit<CartLine, "qty">, qty = 1) => {
    const next = [...(data ?? [])]
    const idx = next.findIndex((l) => l.id === item.id)
    if (idx >= 0) next[idx].qty += qty
    else next.push({ ...item, qty })
    save(next)
    mutate(next, false)
  }

  const setQty = (id: string, qty: number) => {
    const next = (data ?? []).map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l))
    save(next)
    mutate(next, false)
  }

  const remove = (id: string) => {
    const next = (data ?? []).filter((l) => l.id !== id)
    save(next)
    mutate(next, false)
  }

  const clear = () => {
    save([])
    mutate([], false)
  }

  return { lines: data ?? [], count, total, add, setQty, remove, clear }
}
