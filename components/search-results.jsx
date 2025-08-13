"use client"

import { useState } from "react"
import Link from "next/link"
import { Star, MapPin, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { allRestaurants, allDishes } from "@/lib/data" // Import data from lib/data.js

export function SearchResults({ searchQuery, onClose }) {
  const { addToCart } = useCart()
  const [activeTab, setActiveTab] = useState("all")

  if (!searchQuery.trim()) {
    return null
  }

  // Filter restaurants based on search query
  const filteredRestaurants = allRestaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.address.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Filter dishes based on search query
  const filteredDishes = allDishes.filter(
    (dish) =>
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.restaurant.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const totalResults = filteredRestaurants.length + filteredDishes.length

  if (totalResults === 0) {
    return (
      <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-2 p-6 z-50">
        <div className="text-center">
          <div className="text-gray-400 mb-2">🔍</div>
          <h3 className="text-lg font-medium mb-1">No results found</h3>
          <p className="text-gray-500">Try searching for something else</p>
        </div>
      </div>
    )
  }

  return (
    <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-xl mt-2 max-h-96 overflow-y-auto z-50">
      {/* Search Results Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">
            Search Results for "{searchQuery}" ({totalResults})
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl font-bold">
            ×
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mt-3">
          <button
            onClick={() => setActiveTab("all")}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeTab === "all"
                ? "text-orange-500 border-orange-500"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            All ({totalResults})
          </button>
          <button
            onClick={() => setActiveTab("restaurants")}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeTab === "restaurants"
                ? "text-orange-500 border-orange-500"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Restaurants ({filteredRestaurants.length})
          </button>
          <button
            onClick={() => setActiveTab("dishes")}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeTab === "dishes"
                ? "text-orange-500 border-orange-500"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Dishes ({filteredDishes.length})
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Show Restaurants */}
        {(activeTab === "all" || activeTab === "restaurants") && filteredRestaurants.length > 0 && (
          <div>
            {activeTab === "all" && (
              <h4 className="font-medium text-gray-700 mb-3 flex items-center">
                🏪 Restaurants ({filteredRestaurants.length})
              </h4>
            )}
            <div className="space-y-3">
              {filteredRestaurants.slice(0, activeTab === "all" ? 3 : 10).map((restaurant) => (
                <Link
                  key={restaurant.id}
                  href={`/restaurants/${restaurant.id}`}
                  onClick={onClose}
                  className="block hover:bg-gray-50 rounded-lg p-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={restaurant.image || "/placeholder.svg"}
                      alt={restaurant.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = "/placeholder.svg?height=64&width=64&text=" + restaurant.name
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h5 className="font-medium text-gray-800">{restaurant.name}</h5>
                        {restaurant.promoted && <Badge className="bg-orange-500 text-white text-xs">Promoted</Badge>}
                      </div>
                      <p className="text-sm text-gray-500 mb-1">{restaurant.cuisine}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-green-500 text-green-500" />
                          <span>{restaurant.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{restaurant.deliveryTime} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{restaurant.address}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-gray-600">{restaurant.deliveryFee}</div>
                  </div>
                </Link>
              ))}
            </div>
            {activeTab === "all" && filteredRestaurants.length > 3 && (
              <button
                onClick={() => setActiveTab("restaurants")}
                className="text-orange-500 text-sm font-medium hover:text-orange-600 mt-2"
              >
                View all {filteredRestaurants.length} restaurants →
              </button>
            )}
          </div>
        )}

        {/* Show Dishes */}
        {(activeTab === "all" || activeTab === "dishes") && filteredDishes.length > 0 && (
          <div>
            {activeTab === "all" && filteredRestaurants.length > 0 && <hr className="border-gray-100 my-4" />}
            {activeTab === "all" && (
              <h4 className="font-medium text-gray-700 mb-3 flex items-center">🍽️ Dishes ({filteredDishes.length})</h4>
            )}
            <div className="space-y-3">
              {filteredDishes.slice(0, activeTab === "all" ? 3 : 10).map((dish) => (
                <div
                  key={dish.id}
                  className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-3 transition-colors"
                >
                  <img
                    src={dish.image || "/placeholder.svg"}
                    alt={dish.name}
                    className="w-16 h-16 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = "/placeholder.svg?height=64&width=64&text=" + dish.name
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-medium text-gray-800">{dish.name}</h5>
                      <Badge variant="outline" className="text-xs">
                        {dish.cuisine}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">{dish.description}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>from {dish.restaurant}</span>
                      <span>•</span>
                      <span className="font-medium text-gray-600">₹{dish.price}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      size="sm"
                      className="bg-orange-500 hover:bg-orange-600 text-white"
                      onClick={() => {
                        addToCart({
                          id: dish.id,
                          name: dish.name,
                          restaurant: dish.restaurant,
                          price: dish.price,
                          image: dish.image,
                          quantity: 1,
                        })
                        onClose()
                      }}
                    >
                      Add
                    </Button>
                    <Link
                      href={`/restaurants/${dish.restaurantId}`}
                      onClick={onClose}
                      className="text-xs text-orange-500 hover:text-orange-600 text-center"
                    >
                      View Menu
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            {activeTab === "all" && filteredDishes.length > 3 && (
              <button
                onClick={() => setActiveTab("dishes")}
                className="text-orange-500 text-sm font-medium hover:text-orange-600 mt-2"
              >
                View all {filteredDishes.length} dishes →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
