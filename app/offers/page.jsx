"use client"

import Link from "next/link"
import { Clock, Gift, Percent, Tag } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { AppHeader } from "@/components/app-header" // Removed AppHeader import

// Sample offers data with real images
const offers = [
  {
    id: 1,
    title: "50% OFF on First Order",
    description: "Get 50% discount on your first order. Maximum discount ₹100",
    code: "FIRST50",
    discount: "50% OFF",
    validUntil: "31 Dec 2025",
    minOrder: 299,
    maxDiscount: 100,
    type: "first-order",
    image: "/images/offers/first-order-50-off.png",
    restaurants: ["All Restaurants"],
    isActive: true,
  },
  {
    id: 2,
    title: "Free Delivery Weekend",
    description: "Free delivery on all orders above ₹199 during weekends",
    code: "FREEDELIVERY",
    discount: "Free Delivery",
    validUntil: "Every Weekend",
    minOrder: 199,
    maxDiscount: 50,
    type: "delivery",
    image: "/images/offers/free-delivery-weekend.png",
    restaurants: ["All Restaurants"],
    isActive: true,
  },
  {
    id: 3,
    title: "Pizza Paradise Special",
    description: "Buy 1 Get 1 Free on all pizzas at Pizza Paradise",
    code: "PIZZA1GET1",
    discount: "Buy 1 Get 1",
    validUntil: "15 Feb 2025",
    minOrder: 399,
    maxDiscount: 500,
    type: "restaurant",
    image: "/images/offers/pizza-buy-1-get-1.png",
    restaurants: ["Pizza Paradise"],
    isActive: true,
  },
  {
    id: 4,
    title: "Flat ₹100 OFF",
    description: "Flat ₹100 discount on orders above ₹500",
    code: "FLAT100",
    discount: "₹100 OFF",
    validUntil: "28 Feb 2025",
    minOrder: 500,
    maxDiscount: 100,
    type: "general",
    image: "/images/offers/flat-100-off.png",
    restaurants: ["All Restaurants"],
    isActive: true,
  },
  {
    id: 5,
    title: "Spice Garden Combo",
    description: "Special combo offer - Main course + Bread + Dessert for ₹399",
    code: "SPICECOMBO",
    discount: "Combo Deal",
    validUntil: "20 Feb 2025",
    minOrder: 399,
    maxDiscount: 200,
    type: "restaurant",
    image: "/images/offers/spice-garden-combo.png",
    restaurants: ["Spice Garden"],
    isActive: true,
  },
  {
    id: 6,
    title: "Student Special",
    description: "20% off for students with valid ID. Valid on weekdays only",
    code: "STUDENT20",
    discount: "20% OFF",
    validUntil: "31 Mar 2025",
    minOrder: 250,
    maxDiscount: 75,
    type: "special",
    image: "/images/offers/student-special.png",
    restaurants: ["All Restaurants"],
    isActive: true,
  },
]

const featuredOffers = [
  {
    id: 101,
    title: "Mega Sale Weekend",
    description: "Up to 60% off on selected restaurants",
    image: "/images/offers/mega-sale-weekend.png",
    bgColor: "bg-gradient-to-r from-purple-500 to-pink-500",
  },
  {
    id: 102,
    title: "New User Bonanza",
    description: "Extra benefits for new users",
    image: "/images/offers/new-user-bonanza.png",
    bgColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
  },
  {
    id: 103,
    title: "Midnight Cravings",
    description: "Special late night offers",
    image: "/images/offers/midnight-cravings.png",
    bgColor: "bg-gradient-to-r from-indigo-500 to-purple-500",
  },
]

export default function OffersPage() {
  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code)
    // In a real app, you'd show a toast notification here
    alert(`Coupon code ${code} copied to clipboard!`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <AppHeader /> */} {/* AppHeader is now rendered via LayoutWrapper in RootLayout */}
      <main className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            <Gift className="inline-block h-8 w-8 mr-2 text-orange-500" />
            Special Offers & Deals
          </h1>
          <p className="text-gray-600 text-lg">Save more on your favorite food with our exclusive offers</p>
        </div>

        {/* Featured Offers Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {featuredOffers.map((offer) => (
            <div key={offer.id} className="relative rounded-lg overflow-hidden shadow-lg group cursor-pointer">
              <img
                src={offer.image || "/placeholder.svg"}
                alt={offer.title}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "/placeholder.svg?height=160&width=400&text=" + offer.title
                }}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-sm opacity-90">{offer.description}</p>
                </div>
              </div>
              <div className="absolute top-2 right-2">
                <Percent className="h-6 w-6 text-white opacity-80" />
              </div>
            </div>
          ))}
        </div>

        {/* Offers Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="mb-6">
            <TabsTrigger value="all">All Offers</TabsTrigger>
            <TabsTrigger value="first-order">First Order</TabsTrigger>
            <TabsTrigger value="delivery">Free Delivery</TabsTrigger>
            <TabsTrigger value="restaurant">Restaurant Specials</TabsTrigger>
            <TabsTrigger value="general">General Offers</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} onCopyCode={copyToClipboard} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="first-order">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers
                .filter((offer) => offer.type === "first-order")
                .map((offer) => (
                  <OfferCard key={offer.id} offer={offer} onCopyCode={copyToClipboard} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="delivery">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers
                .filter((offer) => offer.type === "delivery")
                .map((offer) => (
                  <OfferCard key={offer.id} offer={offer} onCopyCode={copyToClipboard} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="restaurant">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers
                .filter((offer) => offer.type === "restaurant")
                .map((offer) => (
                  <OfferCard key={offer.id} offer={offer} onCopyCode={copyToClipboard} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="general">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers
                .filter((offer) => offer.type === "general")
                .map((offer) => (
                  <OfferCard key={offer.id} offer={offer} onCopyCode={copyToClipboard} />
                ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Terms and Conditions */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold mb-4">Terms & Conditions</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Offers are valid for limited time only and subject to availability</li>
              <li>• Minimum order value requirements must be met to avail the offer</li>
              <li>• Maximum discount limits apply as mentioned in individual offers</li>
              <li>• Offers cannot be combined with other promotions or discounts</li>
              <li>• Apna Food reserves the right to modify or cancel offers without prior notice</li>
              <li>• Offers are applicable only on the Apna Food platform</li>
              <li>• Restaurant-specific offers are valid only at mentioned restaurants</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

function OfferCard({ offer, onCopyCode }) {
  return (
    <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 group">
      <div className="relative">
        <img
          src={offer.image || "/placeholder.svg"}
          alt={offer.title}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = "/placeholder.svg?height=160&width=300&text=" + offer.discount
          }}
        />
        <Badge className="absolute top-2 right-2 bg-orange-500 text-white font-bold">{offer.discount}</Badge>
        {offer.type === "first-order" && (
          <Badge className="absolute top-2 left-2 bg-green-500 text-white">New User</Badge>
        )}

        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-2">{offer.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{offer.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <Tag className="h-4 w-4 mr-1" />
            <span>Code: </span>
            <code className="bg-gray-100 px-2 py-1 rounded ml-1 font-mono text-orange-600 font-semibold">
              {offer.code}
            </code>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-1" />
            <span>Valid until: {offer.validUntil}</span>
          </div>
          <div className="text-sm text-gray-500">
            Min order: ₹{offer.minOrder} | Max discount: ₹{offer.maxDiscount}
          </div>
          <div className="text-sm text-gray-500">Valid at: {offer.restaurants.join(", ")}</div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 bg-transparent hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300"
            onClick={() => onCopyCode(offer.code)}
          >
            Copy Code
          </Button>
          <Button size="sm" className="flex-1 bg-orange-500 hover:bg-orange-600" asChild>
            <Link href="/restaurants">Order Now</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
