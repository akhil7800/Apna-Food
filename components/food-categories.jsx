"use client"

import Link from "next/link"
import Image from "next/image" // next/image for optimized images

// Sample data for food categories
const categories = [
  { name: "Biryani", image: "/images/biryani.png", href: "/restaurants?cuisine=Biryani" },
  { name: "Burgers", image: "/images/burgers.png", href: "/restaurants?cuisine=Burgers" },
  { name: "Chinese", image: "/images/chinese.png", href: "/restaurants?cuisine=Chinese" },
  { name: "Desserts", image: "/images/desserts.png", href: "/restaurants?cuisine=Desserts" },
  { name: "Healthy", image: "/images/healthy.png", href: "/restaurants?cuisine=Healthy" },
  { name: "Pizza", image: "/images/pizza.png", href: "/restaurants?cuisine=Pizza" },
  { name: "South Indian", image: "/images/south-indian.png", href: "/restaurants?cuisine=South Indian" },
  { name: "Thali", image: "/images/thali.png", href: "/restaurants?cuisine=Thali" },
]

export function FoodCategories() {
  return (
    <div className="flex overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-6 justify-between">
      {categories.map((category) => (
        <Link
          key={category.name}
          href={category.href}
          className="flex-shrink-0 w-32 sm:w-40 lg:w-auto flex flex-col items-center text-center group hover:scale-105 transition-transform duration-300 ease-in-out"
        >
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
            <Image
              src={category.image || "/placeholder.svg"}
              alt={category.name}
              width={128}
              height={128}
              className="object-cover w-full h-full"
              onError={(e) => {
                e.target.src = `/placeholder.svg?height=128&width=128&text=${category.name}`
              }}
            />
          </div>
          <p className="mt-3 text-sm sm:text-base font-medium text-gray-700 group-hover:text-orange-600 transition-colors">
            {category.name}
          </p>
        </Link>
      ))}
    </div>
  )
}
