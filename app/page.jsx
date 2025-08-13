"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, ChefHat, Clock, Star, Smartphone, Package, Bike, Heart, Users, Award, MapPin, Navigation } from "lucide-react" // Added location icons

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FeaturedRestaurants } from "@/components/featured-restaurants"
import { FoodCategories } from "@/components/food-categories"
import { PopularItems } from "@/components/popular-items"
// import { AppHeader } from "@/components/app-header" // Removed AppHeader import
import { SearchResults } from "@/components/search-results"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card" // Imported Card components
import { useSearchParams } from "next/navigation"

const heroImages = [
  {
    src: "/images/hero-food-collage.jpg",
    alt: "Delicious Indian Food Spread - Biryani, Curry, and Traditional Dishes",
  },
  {
    src: "/images/hero-indian-feast.jpg",
    alt: "Traditional Indian Feast - Authentic Spices and Flavors",
  },
  {
    src: "/images/hero-delivery-food.jpg",
    alt: "Fresh Food Delivery - Hot and Delicious Meals",
  },
  {
    src: "/images/hero-thali.png",
    alt: "Traditional Indian Thali - Complete Meal Experience",
  },
]

// Additional food gallery images with restaurant connections
const foodGalleryImages = [
  { src: "/images/dishes/butter-chicken.png", alt: "Butter Chicken", title: "Butter Chicken", restaurantId: 1, restaurantName: "Spice Garden" },
  { src: "/images/dishes/margherita-pizza.png", alt: "Margherita Pizza", title: "Margherita Pizza", restaurantId: 2, restaurantName: "Pizza Paradise" },
  { src: "/images/burgers.png", alt: "Classic Burger", title: "Classic Burger", restaurantId: 5, restaurantName: "Burger Junction" },
  { src: "/images/dishes/mediterranean-bowl.png", alt: "Mediterranean Bowl", title: "Mediterranean Bowl", restaurantId: 8, restaurantName: "Cafe Milano" },
  { src: "/images/dishes/chocolate-lava-cake.png", alt: "Chocolate Lava Cake", title: "Chocolate Lava Cake", restaurantId: 6, restaurantName: "Dessert Paradise" },
  { src: "/images/menu/paneer-butter-masala.png", alt: "Paneer Butter Masala", title: "Paneer Butter Masala", restaurantId: 1, restaurantName: "Spice Garden" },
  { src: "/images/menu/chicken-tikka.png", alt: "Chicken Tikka", title: "Chicken Tikka", restaurantId: 2, restaurantName: "Pizza Paradise" },
  { src: "/images/menu/rasmalai.png", alt: "Rasmalai", title: "Rasmalai", restaurantId: 6, restaurantName: "Dessert Paradise" },
  { src: "/images/menu/dal-makhani.png", alt: "Dal Makhani", title: "Dal Makhani", restaurantId: 1, restaurantName: "Spice Garden" },
  { src: "/images/menu/butter-naan.png", alt: "Butter Naan", title: "Butter Naan", restaurantId: 1, restaurantName: "Spice Garden" },
  { src: "/images/menu/paneer-tikka.png", alt: "Paneer Tikka", title: "Paneer Tikka", restaurantId: 1, restaurantName: "Spice Garden" },
  { src: "/images/menu/veg-spring-rolls.png", alt: "Veg Spring Rolls", title: "Veg Spring Rolls", restaurantId: 3, restaurantName: "Wok & Roll" },
]

// Restaurant showcase images with IDs
const restaurantShowcase = [
  { src: "/images/biryani-palace-restaurant.png", alt: "Biryani Palace", title: "Biryani Palace", rating: "4.8", cuisine: "Hyderabadi", id: 10 },
  { src: "/images/pizza-paradise-restaurant.png", alt: "Pizza Paradise", title: "Pizza Paradise", rating: "4.6", cuisine: "Italian", id: 2 },
  { src: "/images/burger-junction-restaurant.png", alt: "Burger Junction", title: "Burger Junction", rating: "4.7", cuisine: "American", id: 5 },
  { src: "/images/south-spice-restaurant.png", alt: "South Spice", title: "South Spice", rating: "4.5", cuisine: "South Indian", id: 4 },
  { src: "/images/healthy-bites-restaurant.png", alt: "Healthy Bites", title: "Healthy Bites", rating: "4.9", cuisine: "Healthy", id: 11 },
  { src: "/images/dessert-paradise-restaurant.png", alt: "Dessert Paradise", title: "Dessert Paradise", rating: "4.4", cuisine: "Desserts", id: 6 },
]

export default function Home() {
  const searchParams = useSearchParams()
  const categoryQuery = searchParams.get('category')
  
  // Safe navigation function
  const navigate = (url) => {
    if (typeof window !== 'undefined') {
      window.location.href = url;
    }
  }
  
  const [searchQuery, setSearchQuery] = useState("")
  const [showResults, setShowResults] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [deliveryLocation, setDeliveryLocation] = useState("Mumbai, Maharashtra")
  const [locationInput, setLocationInput] = useState("")
  const [showLocationModal, setShowLocationModal] = useState(false)

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const handleSearchChange = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    setShowResults(query.trim().length > 0)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setShowResults(true)
    }
  }

  const closeSearchResults = () => {
    setShowResults(false)
    setSearchQuery("")
  }

  // Location functions
  const handleLocationChange = (newLocation) => {
    setDeliveryLocation(newLocation)
    setShowLocationModal(false)
  }

  const handleGPSLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would reverse geocode these coordinates
          setDeliveryLocation("Current Location")
          setShowLocationModal(false)
        },
        (error) => {
          alert("Unable to get your location. Please enter manually.")
        }
      )
    } else {
      alert("Geolocation is not supported by this browser.")
    }
  }

  const handleSavedAddress = () => {
    const savedAddresses = ["Home - Andheri West", "Office - Bandra East", "Gym - Juhu"]
    const randomAddress = savedAddresses[Math.floor(Math.random() * savedAddresses.length)]
    setDeliveryLocation(randomAddress)
    setShowLocationModal(false)
  }

  const handleCitySelect = (city) => {
    setDeliveryLocation(`${city}, India`)
    setShowLocationModal(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <AppHeader /> */} {/* AppHeader is now rendered via LayoutWrapper in RootLayout */}
      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image Carousel */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=600&width=1200&text=Delicious+Indian+Food"
                }}
              />
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 via-red-500/70 to-pink-500/60"></div>

        {/* Content */}
        <div className="relative z-10 py-16 md:py-24 px-4 md:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-white space-y-6">
                {/* Badge */}
                <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
                  <ChefHat className="h-4 w-4 mr-2" />
                  <span>Authentic Indian Cuisine</span>
                </div>

                {/* Main Heading */}
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    <span className="block">Delicious Food</span>
                    <span className="block text-yellow-300">Delivered Fast</span>
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                    Order from your favorite restaurants and get authentic Indian food delivered in minutes.
                  </p>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6 text-white/90">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 mr-2" />
                    <span className="font-semibold">4.8+ Rating</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-green-400 mr-2" />
                    <span className="font-semibold">25 Min Delivery</span>
                  </div>
                  <div className="flex items-center">
                    <ChefHat className="h-5 w-5 text-orange-400 mr-2" />
                    <span className="font-semibold">500+ Restaurants</span>
                  </div>
                </div>

                {/* Location Indicator */}
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm font-medium flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>Delivering to: {deliveryLocation}</span>
                    <button className="ml-2 text-white/80 hover:text-white transition-colors">
                      <Navigation className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Enhanced Search Section */}
                <div className="relative">
                  <form onSubmit={handleSearchSubmit}>
                    <div className="relative">
                      <Input
                        placeholder="Search for food, restaurants, or cuisines..."
                        className="pl-12 pr-24 py-6 rounded-2xl text-black w-full text-lg bg-white/95 backdrop-blur-sm border-0 shadow-2xl focus:ring-4 focus:ring-white/30 transition-all duration-300"
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onFocus={() => searchQuery.trim() && setShowResults(true)}
                      />
                      <Search className="absolute left-4 top-4 text-gray-400 h-6 w-6" />
                      <Button
                        type="submit"
                        className="absolute right-2 top-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 px-6 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        Search
                      </Button>
                    </div>
                  </form>

                  {/* Search Results Dropdown */}
                  {showResults && <SearchResults searchQuery={searchQuery} onClose={closeSearchResults} />}
                </div>

                {/* Popular Search Suggestions */}
                <div className="space-y-3">
                  <p className="text-sm text-white/80 font-medium">🔥 Trending searches:</p>
                  <div className="flex flex-wrap gap-3">
                    {["Biryani", "Pizza", "Butter Chicken", "Chinese", "South Indian", "Desserts"].map((term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setSearchQuery(term)
                          setShowResults(true)
                        }}
                        className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 border border-white/20"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    asChild
                  >
                    <Link href="/restaurants">Browse Restaurants</Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-3 rounded-xl transition-all duration-300 bg-transparent"
                    asChild
                  >
                    <Link href="/offers">View Offers</Link>
                  </Button>
                </div>
              </div>

              {/* Right Content - Enhanced Food Cards */}
              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-4">
                  {/* Featured Food Cards */}
                  <div className="space-y-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer" onClick={() => navigate('/restaurants/1')}>
                      <img
                        src="/images/dishes/butter-chicken.png"
                        alt="Butter Chicken"
                        className="w-full h-24 object-cover rounded-xl mb-3"
                        onError={(e) => {
                          e.target.src = "/placeholder.svg?height=100&width=150&text=Butter+Chicken"
                        }}
                      />
                      <h3 className="text-white font-semibold">Butter Chicken</h3>
                      <p className="text-white/80 text-sm">₹299 • 25 min</p>
                      <p className="text-white/60 text-xs">Spice Garden</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer" onClick={() => navigate('/restaurants/2')}>
                      <img
                        src="/images/dishes/margherita-pizza.png"
                        alt="Margherita Pizza"
                        className="w-full h-24 object-cover rounded-xl mb-3"
                        onError={(e) => {
                          e.target.src = "/placeholder.svg?height=100&width=150&text=Margherita+Pizza"
                        }}
                      />
                      <h3 className="text-white font-semibold">Margherita Pizza</h3>
                      <p className="text-white/80 text-sm">₹249 • 20 min</p>
                      <p className="text-white/60 text-xs">Pizza Paradise</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer" onClick={() => navigate('/restaurants/2')}>
                      <img
                        src="/images/menu/chicken-tikka.png"
                        alt="Chicken Tikka"
                        className="w-full h-24 object-cover rounded-xl mb-3"
                        onError={(e) => {
                          e.target.src = "/placeholder.svg?height=100&width=150&text=Chicken+Tikka"
                        }}
                      />
                      <h3 className="text-white font-semibold">Chicken Tikka</h3>
                      <p className="text-white/80 text-sm">₹259 • 30 min</p>
                      <p className="text-white/60 text-xs">Pizza Paradise</p>
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer" onClick={() => navigate('/restaurants/1')}>
                      <img
                        src="/images/menu/paneer-butter-masala.png"
                        alt="Paneer Butter Masala"
                        className="w-full h-24 object-cover rounded-xl mb-3"
                        onError={(e) => {
                          e.target.src = "/placeholder.svg?height=100&width=150&text=Paneer+Butter+Masala"
                        }}
                      />
                      <h3 className="text-white font-semibold">Paneer Butter Masala</h3>
                      <p className="text-white/80 text-sm">₹279 • 25 min</p>
                      <p className="text-white/60 text-xs">Spice Garden</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer" onClick={() => navigate('/restaurants/6')}>
                      <img
                        src="/images/dishes/chocolate-lava-cake.png"
                        alt="Chocolate Lava Cake"
                        className="w-full h-24 object-cover rounded-xl mb-3"
                        onError={(e) => {
                          e.target.src = "/placeholder.svg?height=100&width=150&text=Chocolate+Lava+Cake"
                        }}
                      />
                      <h3 className="text-white font-semibold">Chocolate Lava Cake</h3>
                      <p className="text-white/80 text-sm">₹199 • 15 min</p>
                      <p className="text-white/60 text-xs">Dessert Paradise</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer" onClick={() => navigate('/restaurants/6')}>
                      <img
                        src="/images/menu/rasmalai.png"
                        alt="Rasmalai"
                        className="w-full h-24 object-cover rounded-xl mb-3"
                        onError={(e) => {
                          e.target.src = "/placeholder.svg?height=100&width=150&text=Rasmalai"
                        }}
                      />
                      <h3 className="text-white font-semibold">Rasmalai</h3>
                      <p className="text-white/80 text-sm">₹149 • 10 min</p>
                      <p className="text-white/60 text-xs">Dessert Paradise</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? "bg-white shadow-lg" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section className="py-12 px-4 md:px-6 lg:px-8 bg-white border-b">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Deliver to Your Location</h2>
            <p className="text-gray-600 text-lg">Enter your delivery address to find restaurants near you</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-orange-500 p-3 rounded-full">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <Input
                    placeholder="Enter your delivery address..."
                    className="pl-12 pr-4 py-4 text-lg border-2 border-orange-200 focus:border-orange-500 rounded-xl"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                  />
                  <Navigation className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-orange-500" />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button 
                    onClick={handleGPSLocation}
                    className="bg-white hover:bg-orange-50 border border-orange-200 rounded-lg p-3 text-center transition-colors"
                  >
                    <MapPin className="h-5 w-5 text-orange-500 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Use GPS</span>
                  </button>
                  <button 
                    onClick={handleSavedAddress}
                    className="bg-white hover:bg-orange-50 border border-orange-200 rounded-lg p-3 text-center transition-colors"
                  >
                    <MapPin className="h-5 w-5 text-orange-500 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Saved Address</span>
                  </button>
                  <button 
                    onClick={() => handleLocationChange("Office - Bandra East")}
                    className="bg-white hover:bg-orange-50 border border-orange-200 rounded-lg p-3 text-center transition-colors"
                  >
                    <MapPin className="h-5 w-5 text-orange-500 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Office</span>
                  </button>
                  <button 
                    onClick={() => handleLocationChange("Home - Andheri West")}
                    className="bg-white hover:bg-orange-50 border border-orange-200 rounded-lg p-3 text-center transition-colors"
                  >
                    <MapPin className="h-5 w-5 text-orange-500 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-700">Home</span>
                  </button>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button 
                    onClick={() => {
                      if (locationInput.trim()) {
                        handleLocationChange(locationInput)
                      } else {
                        alert("Please enter a delivery address")
                      }
                    }}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 py-3 text-lg font-semibold rounded-xl"
                  >
                    Set Delivery Location
                  </Button>
                  <Button 
                    onClick={() => setShowLocationModal(true)}
                    variant="outline" 
                    className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50 py-3 text-lg font-semibold rounded-xl"
                  >
                    View All Areas
                  </Button>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-orange-200">
                <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span>Currently serving in 50+ cities</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    <span>Fast delivery in 25-35 minutes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Popular Cities */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-center mb-6">Popular Cities</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata",
                "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Kanpur", "Nagpur"
              ].map((city) => (
                <button
                  key={city}
                  onClick={() => handleCitySelect(city)}
                  className="bg-white hover:bg-orange-50 border border-orange-200 rounded-lg p-3 text-center transition-all duration-300 hover:scale-105 hover:shadow-md"
                >
                  <MapPin className="h-4 w-4 text-orange-500 mx-auto mb-1" />
                  <span className="text-sm font-medium text-gray-700">{city}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Select Your City</h3>
              <button 
                onClick={() => setShowLocationModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2">
              {[
                "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata",
                "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Kanpur", "Nagpur",
                "Indore", "Bhopal", "Patna", "Chandigarh", "Amritsar", "Varanasi"
              ].map((city) => (
                <button
                  key={city}
                  onClick={() => handleCitySelect(city)}
                  className="w-full text-left p-3 hover:bg-orange-50 rounded-lg transition-colors flex items-center space-x-3"
                >
                  <MapPin className="h-4 w-4 text-orange-500" />
                  <span className="font-medium">{city}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Food Categories */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What's on your mind?</h2>
            <p className="text-gray-600 text-lg">Explore our delicious food categories</p>
          </div>
          <FoodCategories />
        </div>
      </section>



      {/* Top Rated Restaurants Section */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Top Rated Restaurants</h2>
              <p className="text-gray-600 text-lg">Experience the best dining with our premium partners</p>
            </div>
            <Link href="/restaurants" className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurantShowcase.map((restaurant, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer" asChild>
                <Link href={`/restaurants/${restaurant.id}`}>
                  <div className="relative">
                    <img
                      src={restaurant.src}
                      alt={restaurant.alt}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = `/placeholder.svg?height=200&width=400&text=${encodeURIComponent(restaurant.title)}`
                      }}
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                      <span className="font-semibold text-sm">{restaurant.rating}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{restaurant.title}</h3>
                    <p className="text-gray-600 mb-2">{restaurant.cuisine} • Authentic flavors</p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-500">25-35 min delivery</span>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Open Now</span>
                    </div>
                    <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600">
                      Order Now
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mouthwatering Dishes Section */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Mouthwatering Dishes</h2>
              <p className="text-gray-600 text-lg">Discover our most popular and delicious dishes</p>
            </div>
            <Link href="/restaurants" className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {foodGalleryImages.map((item, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer" onClick={() => navigate(`/restaurants/${item.restaurantId}`)}>
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `/placeholder.svg?height=200&width=300&text=${encodeURIComponent(item.title)}`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                    <p className="text-white/80 text-sm">{item.restaurantName}</p>
                    <div className="flex items-center mt-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm ml-1">4.5+</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food Category Highlights */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Explore Cuisines</h2>
              <p className="text-gray-600 text-lg">From traditional Indian to international favorites</p>
            </div>
            <Link href="/categories" className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer" onClick={() => navigate('/restaurants?category=biryani')}>
              <img
                src="/images/biryani.png"
                alt="Biryani"
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=128&width=300&text=Biryani"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg">Biryani</h3>
                  <p className="text-white/80 text-sm">Aromatic & Delicious</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer" onClick={() => navigate('/restaurants?category=pizza')}>
              <img
                src="/images/pizza.png"
                alt="Pizza"
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=128&width=300&text=Pizza"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg">Pizza</h3>
                  <p className="text-white/80 text-sm">Italian Delights</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer" onClick={() => navigate('/restaurants?category=burgers')}>
              <img
                src="/images/burgers.png"
                alt="Burgers"
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=128&width=300&text=Burgers"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg">Burgers</h3>
                  <p className="text-white/80 text-sm">Juicy & Fresh</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer" onClick={() => navigate('/restaurants?category=desserts')}>
              <img
                src="/images/desserts.png"
                alt="Desserts"
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=128&width=300&text=Desserts"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg">Desserts</h3>
                  <p className="text-white/80 text-sm">Sweet Treats</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Restaurants</h2>
              <p className="text-gray-600">Handpicked restaurants just for you</p>
            </div>
            <Link href="/restaurants" className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
              View All →
            </Link>
          </div>
          <FeaturedRestaurants />
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Popular Right Now</h2>
              <p className="text-gray-600">Most loved dishes by our customers</p>
            </div>
            <Link href="/items" className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
              View All →
            </Link>
          </div>
          <PopularItems />
        </div>
      </section>

      {/* Enhanced App Download Section */}
      <section className="py-20 px-4 md:px-6 lg:px-8 bg-gradient-to-r from-orange-50 to-red-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 bg-orange-500 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-red-500 rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-500 rounded-full"></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-green-500 rounded-full"></div>
          <div className="absolute bottom-1/3 left-1/3 w-12 h-12 bg-blue-500 rounded-full"></div>
        </div>
        
        {/* Floating Food Icons */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 text-4xl">🍕</div>
          <div className="absolute bottom-20 left-20 text-4xl">🍔</div>
          <div className="absolute top-1/2 right-10 text-3xl">🍰</div>
          <div className="absolute bottom-1/3 right-1/3 text-3xl">🍜</div>
          <div className="absolute top-1/3 left-10 text-3xl">🍛</div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Download the Apna Food App</h2>
              <p className="text-lg mb-8 text-gray-600 leading-relaxed">
                Get exclusive offers, track your deliveries in real-time, and enjoy a seamless food ordering experience.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="bg-black rounded-xl p-3 hover:scale-105 transition-transform cursor-pointer shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white rounded-lg p-2">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs">Download on the</div>
                      <div className="text-lg font-semibold">App Store</div>
                    </div>
                  </div>
                </div>
                <div className="bg-black rounded-xl p-3 hover:scale-105 transition-transform cursor-pointer shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white rounded-lg p-2">
                      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="text-xs">GET IT ON</div>
                      <div className="text-lg font-semibold">Google Play</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span>4.8 Rating</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-blue-500 mr-1" />
                  <span>50K+ Downloads</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-1" />
                  <span>Free to Use</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                {/* Mobile Phone Frame */}
                <div className="relative w-64 h-96 bg-gray-900 rounded-3xl p-2 shadow-2xl">
                  {/* Screen */}
                  <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl overflow-hidden relative">
                    {/* App Header */}
                    <div className="bg-white/20 backdrop-blur-sm p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                            <span className="text-orange-600 font-bold text-sm">A</span>
                          </div>
                          <span className="text-white font-semibold">Apna Food</span>
                        </div>
                        <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* App Content */}
                    <div className="p-4 space-y-3">
                      {/* Search Bar */}
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-white/60 rounded-full"></div>
                          <span className="text-white/80 text-sm">Search for food...</span>
                        </div>
                      </div>
                      
                      {/* Food Items */}
                      <div className="space-y-2">
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white/30 rounded-lg"></div>
                          <div className="flex-1">
                            <div className="h-3 bg-white/40 rounded w-3/4 mb-1"></div>
                            <div className="h-2 bg-white/30 rounded w-1/2"></div>
                          </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white/30 rounded-lg"></div>
                          <div className="flex-1">
                            <div className="h-3 bg-white/40 rounded w-2/3 mb-1"></div>
                            <div className="h-2 bg-white/30 rounded w-1/3"></div>
                          </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white/30 rounded-lg"></div>
                          <div className="flex-1">
                            <div className="h-3 bg-white/40 rounded w-4/5 mb-1"></div>
                            <div className="h-2 bg-white/30 rounded w-1/2"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Bottom Navigation */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white/20 backdrop-blur-sm p-3">
                      <div className="flex justify-around">
                        <div className="w-6 h-6 bg-white/60 rounded-full"></div>
                        <div className="w-6 h-6 bg-white/30 rounded-full"></div>
                        <div className="w-6 h-6 bg-white/30 rounded-full"></div>
                        <div className="w-6 h-6 bg-white/30 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Home Button */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-white/60 rounded-full"></div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 -right-6 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How Apna Food Works</h2>
            <p className="text-gray-600 text-lg">Ordering your favorite food is just a few steps away</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Smartphone className="h-12 w-12 text-orange-500 mb-4" />
                <CardTitle className="text-xl font-semibold">1. Choose Your Food</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-600">Browse through thousands of restaurants and dishes near you.</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Package className="h-12 w-12 text-orange-500 mb-4" />
                <CardTitle className="text-xl font-semibold">2. Place Your Order</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-600">Add items to your cart, choose payment, and confirm your order.</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Bike className="h-12 w-12 text-orange-500 mb-4" />
                <CardTitle className="text-xl font-semibold">3. Fast Delivery</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-gray-600">Our delivery partners will bring your hot food to your doorstep.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Customer Testimonials Section */}
      <section className="py-16 px-4 md:px-6 lg:px-8 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 text-lg">Hear from our happy foodies!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Apna Food has transformed my dinner routine! The app is super easy to use, and the food always
                  arrives hot and fresh. Highly recommend!"
                </p>
                <div className="flex items-center">
                  <img
                    src="/images/customer-review-1.jpg"
                    alt="Customer 1"
                    className="h-10 w-10 rounded-full mr-3 object-cover"
                    onError={(e) => {
                      e.target.src = "/placeholder.svg?height=40&width=40&text=User1"
                    }}
                  />
                  <div>
                    <p className="font-semibold text-gray-800">Anjali Gupta</p>
                    <p className="text-sm text-gray-500">Food Enthusiast</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">
                  "The variety of restaurants on Apna Food is amazing! I can always find exactly what I'm craving, and
                  the delivery is incredibly fast."
                </p>
                <div className="flex items-center">
                  <img
                    src="/placeholder.svg?height=40&width=40&text=User2"
                    alt="Customer 2"
                    className="h-10 w-10 rounded-full mr-3 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">Rahul Singh</p>
                    <p className="text-sm text-gray-500">Busy Professional</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">
                  "I love the seamless ordering process and the real-time tracking. Apna Food makes my life so much
                  easier when I need a quick meal!"
                </p>
                <div className="flex items-center">
                  <img
                    src="/placeholder.svg?height=40&width=40&text=User3"
                    alt="Customer 3"
                    className="h-10 w-10 rounded-full mr-3 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">Anjali Desai</p>
                    <p className="text-sm text-gray-500">Student</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 md:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-6">
                <span className="text-3xl font-bold text-orange-500">Apna</span>
                <span className="text-3xl font-bold">Food</span>
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Delicious food delivered to your doorstep with love and care.
              </p>
              <p className="text-sm text-gray-400">
                Developed with ❤️ by{" "}
                <Link href="/about" className="text-orange-400 hover:text-orange-300 transition-colors">
                  Gaurav Kumar Yadav
                </Link>
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">About Us</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Support</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="mailto:gauravkumaryadav8953630485@gmail.com"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Follow Developer</h4>
              <div className="flex space-x-4">
                <Link
                  href="https://github.com/Gauravkumaryadav4321"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <span className="sr-only">GitHub</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
                <Link
                  href="https://www.linkedin.com/in/gaurav-kumar-yadav-30406a236/"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </Link>
                <Link
                  href="mailto:gauravkumaryadav8953630485@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <span className="sr-only">Email</span>
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-300">
            <p>© 2025 Apna Food. All rights reserved. Made with ❤️ by Gaurav Kumar Yadav</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
