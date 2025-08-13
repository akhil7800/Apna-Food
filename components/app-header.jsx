"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, ShoppingBag, User, X, Plus, Minus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"

export function AppHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { cartItems, updateQuantity, removeFromCart } = useCart()
  const { user, logout } = useAuth()

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-orange-500">Apna</span>
            <span className="text-2xl font-bold text-gray-800">Food</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-orange-500 font-medium">
              Home
            </Link>
            <Link href="/restaurants" className="text-gray-700 hover:text-orange-500 font-medium">
              Restaurants
            </Link>
            <Link href="/offers" className="text-gray-700 hover:text-orange-500 font-medium">
              Offers
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-orange-500 font-medium">
              About Us
            </Link>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-2">
                <Link href="/account">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={logout} className="hidden md:flex">
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                  <ShoppingBag className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                  <span className="sr-only">Shopping Cart</span>
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between border-b pb-4">
                    <h2 className="text-lg font-semibold">Your Cart</h2>
                    <div className="text-sm text-gray-500">{cartItemCount} items</div>
                  </div>

                  <div className="flex-1 overflow-auto py-6">
                    {cartItems.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <ShoppingBag className="h-12 w-12 text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium mb-1">Your cart is empty</h3>
                        <p className="text-gray-500 mb-4">Add items to get started</p>
                        <Button asChild>
                          <Link href="/restaurants">Browse Restaurants</Link>
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex items-center gap-4">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="h-16 w-16 object-cover rounded-md"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm text-gray-500">{item.restaurant}</p>
                              <div className="flex items-center justify-between mt-1">
                                <div className="flex items-center border rounded-md">
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-8 w-8 rounded-none"
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  >
                                    <Minus className="h-4 w-4" />
                                    <span className="sr-only">Decrease quantity</span>
                                  </Button>
                                  <span className="px-2 text-sm font-medium">{item.quantity}</span>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-8 w-8 rounded-none"
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  >
                                    <Plus className="h-4 w-4" />
                                    <span className="sr-only">Increase quantity</span>
                                  </Button>
                                </div>
                                <p className="font-medium">₹{item.price * item.quantity}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {cartItems.length > 0 && (
                    <div className="border-t pt-4">
                      <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>₹{cartItems.reduce((total, item) => total + item.price * item.quantity, 0)}</span>
                      </div>
                      <div className="flex justify-between mb-4">
                        <span>Delivery Fee</span>
                        <span>₹40</span>
                      </div>
                      <div className="flex justify-between font-bold mb-6">
                        <span>Total</span>
                        <span>₹{cartItems.reduce((total, item) => total + item.price * item.quantity, 0) + 40}</span>
                      </div>
                      <Button className="w-full" asChild>
                        <Link href="/checkout">Proceed to Checkout</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="flex items-center justify-between h-16 px-4 border-b">
            <Link href="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
              <span className="text-2xl font-bold text-orange-500">Apna</span>
              <span className="text-2xl font-bold text-gray-800">Food</span>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <nav className="px-4 py-6">
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className="text-lg font-medium text-gray-900 hover:text-orange-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/restaurants"
                  className="text-lg font-medium text-gray-900 hover:text-orange-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Restaurants
                </Link>
              </li>
              <li>
                <Link
                  href="/offers"
                  className="text-lg font-medium text-gray-900 hover:text-orange-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Offers
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-lg font-medium text-gray-900 hover:text-orange-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="text-lg font-medium text-gray-900 hover:text-orange-500"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Account
                </Link>
              </li>
              {!user && (
                <>
                  <li>
                    <Link
                      href="/login"
                      className="text-lg font-medium text-gray-900 hover:text-orange-500"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/signup"
                      className="text-lg font-medium text-gray-900 hover:text-orange-500"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
