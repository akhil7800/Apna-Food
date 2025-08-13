import Link from "next/link"
import { Star, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

// Sample data for featured restaurants with interior and exterior images
const restaurants = [
  {
    id: 1,
    name: "Spice Garden",
    interiorImage: "/images/spice-garden-restaurant.png",
    exteriorImage: "/images/spice-garden-exterior.png",
    cuisine: "North Indian",
    rating: 4.5,
    deliveryTime: "25-35",
    deliveryFee: "₹30",
    promoted: true,
    address: "MG Road, Mumbai",
  },
  {
    id: 11,
    name: "Biryani Palace",
    interiorImage: "/images/biryani-palace-restaurant.png",
    exteriorImage: "/images/biryani-palace-exterior.png",
    cuisine: "Hyderabadi",
    rating: 4.8,
    deliveryTime: "35-45",
    deliveryFee: "₹40",
    promoted: true,
    address: "Banjara Hills, Hyderabad",
  },
  {
    id: 10,
    name: "Thai Garden",
    interiorImage: "/images/thai-garden-restaurant.png",
    exteriorImage: "/images/thai-garden-exterior.png",
    cuisine: "Thai",
    rating: 4.5,
    deliveryTime: "30-40",
    deliveryFee: "₹45",
    promoted: true,
    address: "Koregaon Park, Pune",
  },
  {
    id: 21,
    name: "Korean BBQ House",
    interiorImage: "/images/korean-bbq-restaurant.png",
    exteriorImage: "/images/korean-bbq-exterior.png",
    cuisine: "Korean",
    rating: 4.6,
    deliveryTime: "35-45",
    deliveryFee: "₹55",
    promoted: true,
    address: "Cyber City, Gurgaon",
  },
]

export function FeaturedRestaurants() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {restaurants.map((restaurant) => (
        <Link href={`/restaurants/${restaurant.id}`} key={restaurant.id}>
          <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 group">
            <div className="relative">
              {/* Image Gallery - Shows exterior on hover */}
              <div className="relative overflow-hidden">
                <img
                  src={restaurant.interiorImage || "/placeholder.svg"}
                  alt={`${restaurant.name} interior`}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <img
                  src={restaurant.exteriorImage || "/placeholder.svg"}
                  alt={`${restaurant.name} exterior`}
                  className="w-full h-48 object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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

              {/* Address */}
              <div className="flex items-center text-xs text-gray-400 mb-2">
                <MapPin className="h-3 w-3 mr-1" />
                <span>{restaurant.address}</span>
              </div>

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
      ))}
    </div>
  )
}
