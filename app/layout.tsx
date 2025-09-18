import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Unblocked Games 109",
  description: "Play the latest unblocked games - Unblocked Games 109",
  generator: "Unblocked Games 109",
}

import ClientLayout from "./ClientLayout"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout>{children}</ClientLayout>
}


import './globals.css'