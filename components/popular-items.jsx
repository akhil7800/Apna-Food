"use client"

import Link from "next/link"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"

// Sample data for popular food items with real food images
const popularItems = [
  {
    id: 101,
    name: "Butter Chicken",
    restaurant: "Spice Garden",
    restaurantId: 1,
    image: "/images/dishes/butter-chicken.png",
    price: 299,
    description: "Tender chicken in a rich buttery tomato sauce",
  },
  {
    id: 102,
    name: "Margherita Pizza",
    restaurant: "Pizza Paradise",
    restaurantId: 2,
    image: "/images/dishes/margherita-pizza.png",
    price: 249,
    description: "Classic pizza with tomato, mozzarella and basil",
  },
  {
    id: 103,
    name: "Chicken Biryani",
    restaurant: "Biryani Palace",
    restaurantId: 11,
    image: "/images/dishes/chicken-biryani.png",
    price: 349,
    description: "Fragrant basmati rice with tender chicken and spices",
  },
  {
    id: 104,
    name: "Pad Thai",
    restaurant: "Thai Garden",
    restaurantId: 10,
    image: "/images/dishes/pad-thai.png",
    price: 279,
    description: "Stir-fried rice noodles with shrimp and peanuts",
  },
  {
    id: 105,
    name: "Korean BBQ Platter",
    restaurant: "Korean BBQ House",
    restaurantId: 21,
    image: "/images/dishes/korean-bbq-platter.png",
    price: 599,
    description: "Grilled marinated beef with Korean sides",
  },
  {
    id: 106,
    name: "Fish Tacos",
    restaurant: "Taco Fiesta",
    restaurantId: 9,
    image: "/images/dishes/fish-tacos.png",
    price: 229,
    description: "Grilled fish with fresh salsa and avocado",
  },
  {
    id: 107,
    name: "Chocolate Lava Cake",
    restaurant: "Dessert Paradise",
    restaurantId: 17,
    image: "/images/dishes/chocolate-lava-cake.png",
    price: 149,
    description: "Warm chocolate cake with molten center",
  },
  {
    id: 108,
    name: "Mediterranean Bowl",
    restaurant: "Mediterranean Delight",
    restaurantId: 14,
    image: "/images/dishes/mediterranean-bowl.png",
    price: 319,
    description: "Quinoa bowl with grilled chicken and hummus",
  },
]

export function PopularItems() {
  const { addToCart } = useCart()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {popularItems.map((item) => (
        <Card key={item.id} className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 group">
          <Link href={`/restaurants/${item.restaurantId}/items/${item.id}`}>
            <div className="relative overflow-hidden">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=200&width=300&text=" + item.name
                }}
              />
              {/* Overlay for better text visibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Popular badge */}
              <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                Popular
              </div>
            </div>
          </Link>

          <CardContent className="p-4">
            <Link href={`/restaurants/${item.restaurantId}/items/${item.id}`}>
              <h3 className="font-bold text-lg mb-1 hover:text-orange-600 transition-colors">{item.name}</h3>
            </Link>
            <p className="text-gray-500 text-sm mb-2">{item.restaurant}</p>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>

            <div className="flex items-center justify-between">
              <span className="font-bold text-lg text-gray-800">₹{item.price}</span>
              <Button
                size="sm"
                className="rounded-full bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200"
                onClick={() =>
                  addToCart({
                    id: item.id,
                    name: item.name,
                    restaurant: item.restaurant,
                    price: item.price,
                    image: item.image,
                    quantity: 1,
                  })
                }
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
