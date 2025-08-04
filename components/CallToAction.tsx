"use client"

import { Phone, MessageCircle, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CallToAction() {
  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/918789115227?text=Hi! I'm interested in your services. Please provide more information.",
      "_blank",
    )
  }

  const handleCall = () => {
    window.open("tel:+918789115227", "_self")
  }

  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Whether you're planning your dream vacation to Malaysia or need reliable relocation services, Classic
            International is here to make it happen. Contact us today for personalized solutions and competitive
            pricing.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="text-center text-white">
            <div className="bg-white p-4 rounded-full w-fit mx-auto mb-4">
              <Phone className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Call Us Now</h3>
            <p className="text-blue-100 mb-4">Speak directly with our experts</p>
            <p className="text-2xl font-bold">+91 8789115227</p>
          </div>

          <div className="text-center text-white">
            <div className="bg-white bg-opacity-20 text-white p-4 rounded-full w-fit mx-auto mb-4">
              <MessageCircle className="h-8 w-8 text-green-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp Chat</h3>
            <p className="text-blue-100 mb-4">Quick responses & instant quotes</p>
            <p className="text-lg">Available 24×7</p>
          </div>

          <div className="text-center text-white">
            <div className="bg-white bg-opacity-20 text-white p-4 rounded-full w-fit mx-auto mb-4">
              <MapPin className="h-8 w-8 text-yellow-300" />
            </div>
            <h3 className="text-xl font-bold mb-2">Visit Our Office</h3>
            <p className="text-blue-100 mb-4">Meet us in person</p>
            <p className="text-sm">Harmu Bypass Road, Ranchi</p>
          </div>
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              size="lg"
              className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              onClick={handleCall}
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-4 text-lg font-semibold bg-transparent"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Us
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-2 text-blue-100">
            <Clock className="h-5 w-5" />
            <span>Tour Services: Mon-Sat 9AM-7PM | Moving Services: 24×7 Available</span>
          </div>
        </div>
      </div>
    </section>
  )
}
