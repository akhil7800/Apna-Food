"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Star, Clock, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Menu data - in a real app, this would come from an API
const menuItems = [
  {
    id: 1,
    name: "Butter Chicken",
    description: "Creamy, rich butter chicken with tender chicken pieces in a tomato-based sauce",
    price: 299,
    image: "/images/dishes/butter-chicken.png",
    category: "Main Course",
    rating: 4.8,
    deliveryTime: "25 min",
    spicy: false,
    vegetarian: false,
    popular: true
  },
  {
    id: 2,
    name: "Margherita Pizza",
    description: "Classic Italian pizza with tomato sauce, mozzarella cheese, and fresh basil",
    price: 249,
    image: "/images/dishes/margherita-pizza.png",
    category: "Pizza",
    rating: 4.6,
    deliveryTime: "20 min",
    spicy: false,
    vegetarian: true,
    popular: true
  },
  {
    id: 3,
    name: "Chicken Tikka",
    description: "Tender chicken pieces marinated in spices and grilled to perfection",
    price: 259,
    image: "/images/menu/chicken-tikka.png",
    category: "Appetizer",
    rating: 4.7,
    deliveryTime: "30 min",
    spicy: true,
    vegetarian: false,
    popular: true
  },
  {
    id: 4,
    name: "Paneer Butter Masala",
    description: "Soft paneer cubes in a rich, creamy tomato-based gravy",
    price: 279,
    image: "/images/menu/paneer-butter-masala.png",
    category: "Main Course",
    rating: 4.5,
    deliveryTime: "25 min",
    spicy: false,
    vegetarian: true,
    popular: true
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream",
    price: 199,
    image: "/images/dishes/chocolate-lava-cake.png",
    category: "Dessert",
    rating: 4.9,
    deliveryTime: "15 min",
    spicy: false,
    vegetarian: true,
    popular: true
  },
  {
    id: 6,
    name: "Rasmalai",
    description: "Soft cottage cheese dumplings soaked in sweetened, thickened milk",
    price: 149,
    image: "/images/menu/rasmalai.png",
    category: "Dessert",
    rating: 4.4,
    deliveryTime: "10 min",
    spicy: false,
    vegetarian: true,
    popular: false
  },
  {
    id: 7,
    name: "Korean BBQ Platter",
    description: "Assorted grilled meats and vegetables with Korean dipping sauces",
    price: 399,
    image: "/images/dishes/korean-bbq-platter.png",
    category: "Main Course",
    rating: 4.3,
    deliveryTime: "35 min",
    spicy: true,
    vegetarian: false,
    popular: false
  },
  {
    id: 8,
    name: "Mediterranean Bowl",
    description: "Fresh vegetables, quinoa, and grilled chicken with Mediterranean dressing",
    price: 329,
    image: "/images/dishes/mediterranean-bowl.png",
    category: "Healthy",
    rating: 4.2,
    deliveryTime: "25 min",
    spicy: false,
    vegetarian: false,
    popular: false
  }
]

export default function MenuPage() {
  const searchParams = useSearchParams()
  const dishQuery = searchParams.get('dish')
  const [filteredItems, setFilteredItems] = useState(menuItems)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Main Course', 'Pizza', 'Appetizer', 'Dessert', 'Healthy']

  useEffect(() => {
    if (dishQuery) {
      const filtered = menuItems.filter(item => 
        item.name.toLowerCase().includes(dishQuery.toLowerCase())
      )
      setFilteredItems(filtered)
    } else {
      setFilteredItems(menuItems)
    }
  }, [dishQuery])

  const filterByCategory = (category) => {
    setSelectedCategory(category)
    if (category === 'All') {
      setFilteredItems(menuItems)
    } else {
      const filtered = menuItems.filter(item => item.category === category)
      setFilteredItems(filtered)
    }
  }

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
                <h1 className="text-2xl font-bold text-gray-900">Menu</h1>
                {dishQuery && (
                  <p className="text-sm text-gray-600">Searching for: {dishQuery}</p>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">{filteredItems.length} items</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => filterByCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="container mx-auto px-4 py-8">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No items found</h2>
            <p className="text-gray-600 mb-6">
              {dishQuery ? `No dishes found matching "${dishQuery}"` : 'No items in this category'}
            </p>
            <Button onClick={() => setFilteredItems(menuItems)} className="bg-orange-500 hover:bg-orange-600">
              View All Items
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = `/placeholder.svg?height=200&width=400&text=${encodeURIComponent(item.name)}`
                    }}
                  />
                  {item.popular && (
                    <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Popular
                    </div>
                  )}
                  <button className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg font-semibold">{item.name}</CardTitle>
                    <span className="text-lg font-bold text-orange-500">₹{item.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        <span>{item.rating}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{item.deliveryTime}</span>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex space-x-2 mb-4">
                    {item.vegetarian && (
                      <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                        Veg
                      </span>
                    )}
                    {item.spicy && (
                      <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">
                        Spicy
                      </span>
                    )}
                  </div>

                  <Button className="w-full bg-orange-500 hover:bg-orange-600">
                    Add to Cart - ₹{item.price}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 