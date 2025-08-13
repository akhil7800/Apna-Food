"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

// Create the auth context
const AuthContext = createContext(undefined)

// Create the auth provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Check for existing user session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("apna-food-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  // Login function
  const login = (userData) => {
    setUser(userData)
    localStorage.setItem("apna-food-user", JSON.stringify(userData))
    router.push("/account")
  }

  // Signup function
  const signup = (userData) => {
    setUser(userData)
    localStorage.setItem("apna-food-user", JSON.stringify(userData))
    router.push("/account")
  }

  // Logout function
  const logout = () => {
    setUser(null)
    localStorage.removeItem("apna-food-user")
    router.push("/")
  }

  // Update user function
  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData }
    setUser(updatedUser)
    localStorage.setItem("apna-food-user", JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
