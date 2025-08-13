"use client"

import { AppHeader } from "@/components/app-header"

export function LayoutWrapper({ children }) {
  return (
    <>
      <AppHeader />
      {children}
    </>
  )
}
