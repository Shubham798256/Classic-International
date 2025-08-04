"use client"

import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FloatingButtons() {
  const handleCall = () => {
    window.open("tel:+918789115227", "_self")
  }

  const handleWhatsApp = () => {
    window.open("https://wa.me/918789115227", "_blank")
  }

  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
      <Button
        onClick={handleCall}
        className="bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300"
        size="lg"
      >
        <Phone className="h-6 w-6" />
        <span className="ml-2 hidden sm:inline">Call Now</span>
      </Button>
      <Button
        onClick={handleWhatsApp}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300"
        size="lg"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="ml-2 hidden sm:inline">WhatsApp</span>
      </Button>
    </div>
  )
}
