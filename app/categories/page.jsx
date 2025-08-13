"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Star, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"

// Categories data
const categories = [
  {
    id: "biryani",
    name: "Biryani",
    description: "Aromatic rice dishes with tender meat and fragrant spices",
    image: "/images/biryani.png",
    itemCount: 12,
    popular: true
  },
  {
    id: "pizza",
    name: "Pizza",
    description: "Italian classics with fresh toppings and melted cheese",
    image: "/images/pizza.png",
    itemCount: 8,
    popular: true
  },
  {
    id: "burgers",
    name: "Burgers",
    description: "Juicy patties with fresh vegetables and special sauces",
    image: "/images/burgers.png",
    itemCount: 15,
    popular: true
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Sweet treats and indulgent confections",
    image: "/images/desserts.png",
    itemCount: 10,
    popular: false
  },
  {
    id: "chinese",
    name: "Chinese",
    description: "Authentic Chinese cuisine with bold flavors",
    image: "/images/chinese.png",
    itemCount: 18,
    popular: true
  },
  {
    id: "south-indian",
    name: "South Indian",
    description: "Traditional South Indian dishes with rice and lentils",
    image: "/images/south-indian.png",
    itemCount: 14,
    popular: false
  },
  {
    id: "healthy",
    name: "Healthy",
    description: "Nutritious and balanced meals for health-conscious diners",
    image: "/images/healthy.png",
    itemCount: 9,
    popular: false
  },
  {
    id: "thali",
    name: "Thali",
    description: "Complete Indian meals with variety of dishes",
    image: "/images/thali.png",
    itemCount: 6,
    popular: true
  }
]

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Food Categories</h1>
                <p className="text-sm text-gray-600">Explore our delicious food categories</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">{categories.length} categories</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" asChild>
              <Link href={`/restaurants?category=${category.id}`}>
                <div className="relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = `/placeholder.svg?height=200&width=400&text=${encodeURIComponent(category.name)}`
                    }}
                  />
                  {category.popular && (
                    <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Popular
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium">
                    {category.itemCount} items
                  </div>
                </div>
                <CardContent className="p-6">
                  <CardTitle className="text-lg font-semibold mb-2">{category.name}</CardTitle>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{category.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {category.itemCount} dishes available
                    </span>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      Explore
                    </Button>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        {/* Popular Categories Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.filter(cat => cat.popular).map((category) => (
              <Card key={category.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" asChild>
                <Link href={`/restaurants?category=${category.id}`}>
                  <div className="relative">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-32 object-cover"
                      onError={(e) => {
                        e.target.src = `/placeholder.svg?height=128&width=400&text=${encodeURIComponent(category.name)}`
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-semibold text-lg">{category.name}</h3>
                        <p className="text-white/80 text-sm">{category.itemCount} items</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/restaurants" className="block">
              <div className="bg-orange-50 hover:bg-orange-100 rounded-xl p-6 text-center transition-colors">
                <h3 className="font-semibold text-orange-700 mb-2">Browse All Restaurants</h3>
                <p className="text-sm text-orange-600">Discover restaurants near you</p>
              </div>
            </Link>
            <Link href="/menu" className="block">
              <div className="bg-blue-50 hover:bg-blue-100 rounded-xl p-6 text-center transition-colors">
                <h3 className="font-semibold text-blue-700 mb-2">View Full Menu</h3>
                <p className="text-sm text-blue-600">See all available dishes</p>
              </div>
            </Link>
            <Link href="/offers" className="block">
              <div className="bg-green-50 hover:bg-green-100 rounded-xl p-6 text-center transition-colors">
                <h3 className="font-semibold text-green-700 mb-2">Special Offers</h3>
                <p className="text-sm text-green-600">Get great deals and discounts</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
} 