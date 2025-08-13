"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Clock, Info, MapPin, Plus, Star, Minus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCart } from "@/lib/cart-context"

// Sample restaurant data with better images
const restaurantData = {
  id: 1,
  name: "Spice Garden",
  image: "/images/spice-garden-restaurant.png",
  cuisine: "North Indian",
  rating: 4.5,
  ratings: 1200,
  deliveryTime: "25-35",
  deliveryFee: "₹30",
  address: "123 Food Street, Cuisine Lane, Mumbai",
  description:
    "Authentic North Indian cuisine with a modern twist. Our chefs prepare each dish with fresh ingredients and traditional spices.",
  openingHours: "10:00 AM - 11:00 PM",
  menu: [
    {
      category: "Starters",
      items: [
        {
          id: 101,
          name: "Paneer Tikka",
          description: "Marinated cottage cheese grilled to perfection with aromatic spices",
          price: 249,
          image: "/images/menu/paneer-tikka.png",
          isVeg: true,
          isPopular: true,
        },
        {
          id: 102,
          name: "Chicken Tikka",
          description: "Tender chicken pieces marinated in yogurt and spices, grilled in tandoor",
          price: 299,
          image: "/images/menu/chicken-tikka.png",
          isVeg: false,
          isPopular: true,
        },
        {
          id: 103,
          name: "Veg Spring Rolls",
          description: "Crispy golden rolls filled with fresh vegetables and served with sweet chili sauce",
          price: 199,
          image: "/images/menu/veg-spring-rolls.png",
          isVeg: true,
          isPopular: false,
        },
      ],
    },
    {
      category: "Main Course",
      items: [
        {
          id: 104,
          name: "Butter Chicken",
          description: "Tender chicken in a rich buttery tomato sauce with aromatic spices",
          price: 349,
          image: "/images/dishes/butter-chicken.png",
          isVeg: false,
          isPopular: true,
        },
        {
          id: 105,
          name: "Paneer Butter Masala",
          description: "Cottage cheese cubes in a creamy tomato-based sauce with butter and cream",
          price: 299,
          image: "/images/menu/paneer-butter-masala.png",
          isVeg: true,
          isPopular: true,
        },
        {
          id: 106,
          name: "Dal Makhani",
          description: "Black lentils cooked overnight with butter, cream and aromatic spices",
          price: 249,
          image: "/images/menu/dal-makhani.png",
          isVeg: true,
          isPopular: false,
        },
        {
          id: 107,
          name: "Chicken Biryani",
          description: "Fragrant basmati rice cooked with tender chicken and traditional biryani spices",
          price: 349,
          image: "/images/dishes/chicken-biryani.png",
          isVeg: false,
          isPopular: true,
        },
      ],
    },
    {
      category: "Breads",
      items: [
        {
          id: 108,
          name: "Butter Naan",
          description: "Soft leavened bread brushed with butter, baked in tandoor",
          price: 49,
          image: "/images/menu/butter-naan.png",
          isVeg: true,
          isPopular: false,
        },
        {
          id: 109,
          name: "Garlic Naan",
          description: "Naan bread topped with fresh garlic and herbs, baked to perfection",
          price: 59,
          image: "/images/menu/garlic-naan.png",
          isVeg: true,
          isPopular: true,
        },
        {
          id: 110,
          name: "Roti",
          description: "Traditional whole wheat bread, soft and healthy",
          price: 30,
          image: "/images/menu/roti.png",
          isVeg: true,
          isPopular: false,
        },
      ],
    },
    {
      category: "Desserts",
      items: [
        {
          id: 111,
          name: "Gulab Jamun",
          description: "Deep-fried milk solids soaked in rose-flavored sugar syrup",
          price: 99,
          image: "/images/menu/gulab-jamun.png",
          isVeg: true,
          isPopular: true,
        },
        {
          id: 112,
          name: "Rasmalai",
          description: "Soft cottage cheese dumplings in sweetened, thickened milk with cardamom",
          price: 129,
          image: "/images/menu/rasmalai.png",
          isVeg: true,
          isPopular: false,
        },
      ],
    },
  ],
}

export default function RestaurantPage({ params }) {
  const [activeCategory, setActiveCategory] = useState("Starters")
  const { cartItems, addToCart, updateQuantity } = useCart()

  // In a real app, we would fetch the restaurant data based on the ID
  const restaurant = restaurantData

  // Get all menu categories
  const categories = restaurant.menu.map((section) => section.category)

  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        {/* Restaurant Header */}
        <div className="relative">
          <div className="h-64 overflow-hidden">
            <img
              src={restaurant.image || "/placeholder.svg"}
              alt={restaurant.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "/placeholder.svg?height=300&width=800&text=" + restaurant.name
              }}
            />
          </div>
          <div className="absolute top-4 left-4">
            <Link href="/restaurants">
              <Button variant="secondary" size="icon" className="rounded-full bg-white/80 backdrop-blur-sm">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          {/* Restaurant Info */}
          <div className="bg-white rounded-lg shadow-sm -mt-16 relative z-10 p-6 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-gray-500 mb-3">{restaurant.cuisine}</p>

            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="flex items-center">
                <div className="bg-green-100 text-green-800 px-2 py-1 rounded flex items-center text-sm">
                  <Star className="h-4 w-4 fill-green-800 mr-1" />
                  <span>{restaurant.rating}</span>
                </div>
                <span className="text-sm text-gray-500 ml-2">{restaurant.ratings} ratings</span>
              </div>

              <div className="flex items-center text-gray-500">
                <Clock className="h-4 w-4 mr-1" />
                <span className="text-sm">{restaurant.deliveryTime} min</span>
              </div>

              <div className="text-sm">
                Delivery fee: <span className="font-medium">{restaurant.deliveryFee}</span>
              </div>
            </div>

            <div className="flex items-start text-gray-500 mb-4">
              <MapPin className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
              <span className="text-sm">{restaurant.address}</span>
            </div>

            <p className="text-sm text-gray-600">{restaurant.description}</p>
          </div>

          {/* Menu */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {/* Categories Sidebar */}
            <div className="md:w-1/4">
              <div className="bg-white rounded-lg shadow-sm p-4 sticky top-20">
                <h2 className="font-bold text-lg mb-4">Menu</h2>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          activeCategory === category
                            ? "bg-orange-100 text-orange-800"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                        onClick={() => setActiveCategory(category)}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Menu Items */}
            <div className="md:w-3/4">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <Tabs defaultValue="menu">
                  <TabsList className="mb-6">
                    <TabsTrigger value="menu">Menu</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                    <TabsTrigger value="info">Restaurant Info</TabsTrigger>
                  </TabsList>

                  <TabsContent value="menu">
                    {restaurant.menu.map((section) => (
                      <div key={section.category} id={section.category} className="mb-8">
                        <h3 className="text-xl font-bold mb-4">{section.category}</h3>
                        <div className="space-y-4">
                          {section.items.map((item) => {
                            const itemInCart = cartItems.find((cartItem) => cartItem.id === item.id)
                            return (
                              <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row">
                                  <div className="flex-1 p-4">
                                    <div className="flex items-start">
                                      <div className="mr-3">
                                        {item.isVeg ? (
                                          <div className="w-5 h-5 border-2 border-green-500 flex items-center justify-center">
                                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                          </div>
                                        ) : (
                                          <div className="w-5 h-5 border-2 border-red-500 flex items-center justify-center">
                                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                          </div>
                                        )}
                                      </div>
                                      <div className="flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                          <div>
                                            <h4 className="font-medium text-lg">{item.name}</h4>
                                            {item.isPopular && (
                                              <Badge
                                                variant="outline"
                                                className="bg-orange-50 text-orange-800 border-orange-200 mt-1"
                                              >
                                                ⭐ Bestseller
                                              </Badge>
                                            )}
                                          </div>
                                          <span className="font-bold text-lg text-gray-800">₹{item.price}</span>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-3 leading-relaxed">{item.description}</p>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="relative sm:w-40 h-32 sm:h-auto">
                                    <img
                                      src={item.image || "/placeholder.svg"}
                                      alt={item.name}
                                      className="w-full h-full object-cover rounded-r-lg"
                                      onError={(e) => {
                                        e.target.src = "/placeholder.svg?height=150&width=200&text=" + item.name
                                      }}
                                    />
                                    <div className="absolute bottom-3 right-3">
                                      {itemInCart ? (
                                        <div className="flex items-center bg-white rounded-full shadow-lg">
                                          <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 rounded-full text-orange-500 hover:bg-orange-100"
                                            onClick={() => updateQuantity(item.id, itemInCart.quantity - 1)}
                                          >
                                            <Minus className="h-4 w-4" />
                                            <span className="sr-only">Decrease quantity</span>
                                          </Button>
                                          <span className="px-2 font-medium text-gray-800">{itemInCart.quantity}</span>
                                          <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-8 w-8 rounded-full text-orange-500 hover:bg-orange-100"
                                            onClick={() => updateQuantity(item.id, itemInCart.quantity + 1)}
                                          >
                                            <Plus className="h-4 w-4" />
                                            <span className="sr-only">Increase quantity</span>
                                          </Button>
                                        </div>
                                      ) : (
                                        <Button
                                          size="sm"
                                          className="rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 font-medium px-4"
                                          onClick={() =>
                                            addToCart({
                                              id: item.id,
                                              name: item.name,
                                              restaurant: restaurant.name,
                                              price: item.price,
                                              image: item.image,
                                              quantity: 1,
                                            })
                                          }
                                        >
                                          <Plus className="h-4 w-4 mr-1" />
                                          Add
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </Card>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="reviews">
                    <div className="text-center py-8">
                      <Info className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                      <h3 className="text-lg font-medium mb-2">Reviews Coming Soon</h3>
                      <p className="text-gray-500">We're working on collecting reviews for this restaurant.</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="info">
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-bold mb-2">Address</h3>
                        <p className="text-gray-600">{restaurant.address}</p>
                      </div>

                      <div>
                        <h3 className="font-bold mb-2">Opening Hours</h3>
                        <p className="text-gray-600">{restaurant.openingHours}</p>
                      </div>

                      <div>
                        <h3 className="font-bold mb-2">Cuisine</h3>
                        <p className="text-gray-600">{restaurant.cuisine}</p>
                      </div>

                      <div>
                        <h3 className="font-bold mb-2">About</h3>
                        <p className="text-gray-600">{restaurant.description}</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
