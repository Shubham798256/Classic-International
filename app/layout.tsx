import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Classic International - Tour & Tourism | Packers & Movers | Ranchi, Jharkhand",
  description:
    "Professional Tour & Tourism and Packers & Movers services in Ranchi, Jharkhand. Malaysia packages, Pan-India relocation services.",
  keywords: "tour tourism, packers movers, ranchi, jharkhand, malaysia packages, relocation services",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
