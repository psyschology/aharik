export type Product = {
  id: string
  slug: string
  name: string
  image: string
  price: number
  category: "Ready-to-Eat" | "Snacks" | "Breakfast"
  description: string
  ingredients: string[]
  nutrition: { calories: number; protein: number; carbs: number; fat: number }
}

export const categories = [
  { key: "Ready-to-Eat", label: "Ready-to-Eat Meals", image: "/ready-to-eat-meals.png" },
  { key: "Snacks", label: "Snacks", image: "/indian-snacks.png" },
  { key: "Breakfast", label: "Breakfast", image: "/breakfast-poha-upma.png" },
] as const

export const products: Product[] = [
  {
    id: "p1",
    slug: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    image: "/paneer-butter-masala-bowl.png",
    price: 299,
    category: "Ready-to-Eat",
    description:
      "Creamy, rich, and authentic. Our freeze-dried Paneer Butter Masala brings restaurant-style comfort in minutes.",
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Spices", "Salt"],
    nutrition: { calories: 380, protein: 18, carbs: 22, fat: 24 },
  },
  {
    id: "p2",
    slug: "veg-biryani",
    name: "Veg Biryani",
    image: "/veg-biryani-rice-pot.png",
    price: 279,
    category: "Ready-to-Eat",
    description: "Fluffy basmati rice with aromatic spices and veggies—classic biryani comfort, anywhere.",
    ingredients: ["Basmati Rice", "Mixed Vegetables", "Spices", "Oil", "Salt"],
    nutrition: { calories: 420, protein: 10, carbs: 62, fat: 12 },
  },
  {
    id: "p3",
    slug: "poha",
    name: "Poha",
    image: "/poha-breakfast-bowl.png",
    price: 159,
    category: "Breakfast",
    description: "Light, tangy, and satisfying—your morning staple ready in minutes.",
    ingredients: ["Flattened Rice", "Onion", "Peanuts", "Mustard Seeds", "Turmeric", "Salt"],
    nutrition: { calories: 290, protein: 7, carbs: 48, fat: 8 },
  },
  {
    id: "p4",
    slug: "masala-peanuts",
    name: "Masala Peanuts",
    image: "/masala-peanuts-snack.png",
    price: 129,
    category: "Snacks",
    description: "Crunchy, spicy, and addictive—perfect with chai or late-night study sessions.",
    ingredients: ["Peanuts", "Gram Flour", "Chili", "Spices", "Oil", "Salt"],
    nutrition: { calories: 220, protein: 9, carbs: 10, fat: 16 },
  },
]

export const testimonials = [
  {
    name: "Ananya • Berlin",
    text: "Tastes like home! So convenient between classes—Paneer Butter Masala is my go-to.",
  },
  {
    name: "Rahul • Toronto",
    text: "Affordable, quick, and authentic. Aharik saved me during exams!",
  },
  {
    name: "Meera • Sydney",
    text: "Breakfast solved. Poha in 5 minutes is a dream.",
  },
]

export const adminStats = {
  sales: 126_540,
  orders: 1840,
  products: products.length,
  customers: 920,
}

export type OrderRow = {
  id: string
  customer: string
  status: "Pending" | "Processing" | "Shipped" | "Delivered"
  amount: number
  items: number
}

export const orders: OrderRow[] = [
  { id: "ORD-1852", customer: "Ananya", status: "Pending", amount: 1299, items: 4 },
  { id: "ORD-1851", customer: "Rahul", status: "Processing", amount: 279, items: 1 },
  { id: "ORD-1850", customer: "Meera", status: "Delivered", amount: 588, items: 3 },
]
