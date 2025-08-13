"use client" // Add "use client" directive

import Link from "next/link"
import { useState, useEffect } from "react" // Import useState and useEffect
import { useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, Star } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SearchResults } from "@/components/search-results" // Import SearchResults
import { allRestaurants } from "@/lib/data" // Import allRestaurants from lib/data.js

export default function RestaurantsPage() {
  const searchParams = useSearchParams()
  const categoryQuery = searchParams.get('category')
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [activeTab, setActiveTab] = useState("all")

  const handleSearchChange = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    setShowSearchResults(query.trim().length > 0)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Optionally, you can navigate to a search results page or just let the dropdown handle it
      // For now, we'll just ensure the dropdown is visible
      setShowSearchResults(true)
    }
  }

  const closeSearchResults = () => {
    setShowSearchResults(false)
    // setSearchQuery(""); // Optionally clear search query when closing results
  }

  // Handle category filtering from URL
  useEffect(() => {
    if (categoryQuery) {
      // Map category IDs to tab values
      const categoryMap = {
        'biryani': 'hyderabadi',
        'pizza': 'italian',
        'burgers': 'american',
        'desserts': 'desserts',
        'chinese': 'chinese',
        'south-indian': 'south-indian',
        'healthy': 'healthy',
        'thali': 'north-indian'
      }
      const tabValue = categoryMap[categoryQuery] || 'all'
      setActiveTab(tabValue)
    }
  }, [categoryQuery])

  // Filter restaurants based on the active tab and search query
  const getFilteredRestaurants = (cuisine) => {
    let filtered = allRestaurants
    if (cuisine !== "all") {
      filtered = allRestaurants.filter((r) => r.cuisine === cuisine)
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (restaurant) =>
          restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
          restaurant.address.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }
    return filtered
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold">Restaurants</h1>
          {categoryQuery && (
            <p className="text-gray-600 mt-2">
              Showing restaurants for: <span className="font-semibold capitalize">{categoryQuery.replace('-', ' ')}</span>
            </p>
          )}
        </div>

        {/* Search and Filter */}
        <div className="relative flex flex-col md:flex-row gap-4 mb-6">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search for restaurants or cuisines"
              className="pl-10 pr-4 py-6 w-full"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery.trim() && setShowSearchResults(true)}
            />
            {showSearchResults && <SearchResults searchQuery={searchQuery} onClose={closeSearchResults} />}
          </form>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="mb-6 overflow-x-auto whitespace-nowrap pb-2">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="north-indian">North Indian</TabsTrigger>
            <TabsTrigger value="south-indian">South Indian</TabsTrigger>
            <TabsTrigger value="chinese">Chinese</TabsTrigger>
            <TabsTrigger value="italian">Italian</TabsTrigger>
            <TabsTrigger value="american">American</TabsTrigger>
            <TabsTrigger value="mexican">Mexican</TabsTrigger>
            <TabsTrigger value="thai">Thai</TabsTrigger>
            <TabsTrigger value="healthy">Healthy</TabsTrigger>
            <TabsTrigger value="desserts">Desserts</TabsTrigger>
            <TabsTrigger value="hyderabadi">Hyderabadi</TabsTrigger>
            <TabsTrigger value="japanese">Japanese</TabsTrigger>
            <TabsTrigger value="bengali">Bengali</TabsTrigger>
            <TabsTrigger value="mediterranean">Mediterranean</TabsTrigger>
            <TabsTrigger value="gujarati">Gujarati</TabsTrigger>
            <TabsTrigger value="street food">Street Food</TabsTrigger>
            <TabsTrigger value="cafe">Cafe</TabsTrigger>
            <TabsTrigger value="rajasthani">Rajasthani</TabsTrigger>
            <TabsTrigger value="korean">Korean</TabsTrigger>
            <TabsTrigger value="continental">Continental</TabsTrigger>
            <TabsTrigger value="seafood">Seafood</TabsTrigger>
            <TabsTrigger value="vegan">Vegan</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("all").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="north-indian" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("North Indian").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="south-indian" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("South Indian").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="chinese" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Chinese").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="italian" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Italian").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="american" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("American").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="mexican" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Mexican").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="thai" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Thai").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="healthy" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Healthy").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="desserts" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Desserts").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="hyderabadi" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Hyderabadi").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="japanese" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Japanese").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="bengali" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Bengali").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="mediterranean" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Mediterranean").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="gujarati" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Gujarati").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="street food" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Street Food").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="cafe" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Cafe").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="rajasthani" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Rajasthani").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="korean" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Korean").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="continental" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Continental").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="seafood" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Seafood").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>

          <TabsContent value="vegan" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {getFilteredRestaurants("Vegan").map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

function RestaurantCard({ restaurant }) {
  return (
    <Link href={`/restaurants/${restaurant.id}`}>
      <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 group">
        <div className="relative">
          {/* Image Gallery - Shows exterior on hover */}
          <div className="relative overflow-hidden">
            <img
              src={restaurant.image || "/placeholder.svg"}
              alt={`${restaurant.name} interior`}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.target.src = "/placeholder.svg?height=200&width=300&text=" + restaurant.name
              }}
            />
            <img
              src={restaurant.exteriorImage || "/placeholder.svg"}
              alt={`${restaurant.name} exterior`}
              className="w-full h-48 object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              onError={(e) => {
                e.target.src = "/placeholder.svg?height=200&width=300&text=" + restaurant.name + "+Exterior"
              }}
            />
          </div>

          {restaurant.promoted && <Badge className="absolute top-2 left-2 bg-orange-500 z-10">Promoted</Badge>}

          {/* Image indicator */}
          <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
            <span className="group-hover:hidden">Interior</span>
            <span className="hidden group-hover:inline">Exterior</span>
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
          <p className="text-gray-500 text-sm mb-2">{restaurant.cuisine}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-green-100 text-green-800 px-1.5 py-0.5 rounded flex items-center text-sm mr-2">
                <Star className="h-3 w-3 fill-green-800 mr-0.5" />
                <span>{restaurant.rating}</span>
              </div>
              <span className="text-sm text-gray-500">{restaurant.deliveryTime} min</span>
            </div>
            <span className="text-sm font-medium">{restaurant.deliveryFee}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
