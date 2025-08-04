"use client"

import Image from "next/image"
import { MapPin, Truck, ArrowRight, Star, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ServiceCards() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/918789115227", "_blank")
  }

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 relative overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-6000" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400/30 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400/30 rounded-full animate-float animation-delay-1000" />
        <div className="absolute bottom-32 left-20 w-3 h-3 bg-pink-400/30 rounded-full animate-float animation-delay-2000" />
        <div className="absolute bottom-20 right-40 w-5 h-5 bg-indigo-400/30 rounded-full animate-float animation-delay-3000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 animate-bounce-in">
            Our Premium Services
          </div>
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent mb-6 animate-text-shimmer animate-fade-in-up animation-delay-300">
            Excellence in Every Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up animation-delay-500">
            Experience world-class tour packages and reliable moving services with Classic International. We don't just
            provide services; we create unforgettable experiences and seamless transitions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Enhanced Tour & Tourism Card */}
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-700 group border-0 bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm transform hover:scale-105 animate-slide-in-left">
            <div className="relative h-80 overflow-hidden">
              <Image
                src="/slider5.jpg?height=400&width=600"
                alt="Tour & Tourism"
                fill
                className="object-cover group-hover:scale-125 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent" />

              {/* Animated Overlay Elements */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-4 left-4 w-12 h-12 border-2 border-white/50 rounded-full animate-spin-slow" />
                <div className="absolute bottom-4 right-4 w-8 h-8 bg-white/20 rounded-full animate-pulse" />
              </div>

              <div className="absolute top-6 left-6 transform group-hover:scale-110 transition-transform duration-300">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-xl shadow-lg animate-bounce-in">
                  <MapPin className="h-8 w-8" />
                </div>
              </div>
              <div className="absolute top-6 right-6 flex space-x-2">
                <div className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 animate-fade-in animation-delay-500">
                  <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse" />
                  <span>4.8</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 animate-fade-in animation-delay-700">
                  <Shield className="h-4 w-4 animate-pulse" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
            <CardHeader className="pb-4">
              <CardTitle className="text-3xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent animate-text-shimmer">
                Tour & Tourism
              </CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Explore Malaysia with our exclusive holiday packages
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 transform hover:scale-105 transition-transform duration-300">
                <h4 className="font-bold text-blue-900 mb-4 flex items-center animate-fade-in">
                  <Star className="h-5 w-5 mr-2 text-yellow-500 animate-pulse" />
                  Featured: Malaysia Packages
                </h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { name: "Essential Malaysia - ₹9,990", color: "blue" },
                    { name: "Malaysian Escape - ₹17,990", color: "indigo" },
                    { name: "Majestic Malaysia - ₹21,990", color: "purple" },
                    { name: "Best of Malaysia - ₹24,990", color: "pink" },
                  ].map((pkg, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-2 text-${pkg.color}-800 animate-slide-in-right`}
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <div className={`w-2 h-2 bg-${pkg.color}-500 rounded-full animate-pulse`} />
                      <span>{pkg.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <span className="font-medium">Includes:</span>
                <span>Accommodation • Breakfast • Sightseeing • Transfers</span>
              </div>
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-bounce-in animation-delay-1000"
                onClick={handleWhatsApp}
              >
                Explore Packages
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </CardContent>
          </Card>

          {/* Enhanced Packers & Movers Card */}
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-700 group border-0 bg-gradient-to-br from-white to-orange-50/50 backdrop-blur-sm transform hover:scale-105 animate-slide-in-right">
            <div className="relative h-80 overflow-hidden">
              <Image
                src="/transport4.jpg?height=400&width=600"
                alt="Packers & Movers"
                fill
                className="object-cover group-hover:scale-125 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 via-transparent to-transparent" />

              {/* Animated Overlay Elements */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-4 right-4 w-10 h-10 border-2 border-white/50 rotate-45 animate-spin-slow" />
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-full animate-bounce" />
              </div>

              <div className="absolute top-6 left-6 transform group-hover:scale-110 transition-transform duration-300">
                <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-3 rounded-xl shadow-lg animate-bounce-in">
                  <Truck className="h-8 w-8" />
                </div>
              </div>
              <div className="absolute top-6 right-6 flex space-x-2">
                <div className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 animate-fade-in animation-delay-500">
                  <Clock className="h-4 w-4 animate-pulse" />
                  <span>24×7</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 animate-fade-in animation-delay-700">
                  <Shield className="h-4 w-4 animate-pulse" />
                  <span>Insured</span>
                </div>
              </div>
            </div>
            <CardHeader className="pb-4">
              <CardTitle className="text-3xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent animate-text-shimmer">
                Packers & Movers
              </CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Pan-India relocation services from Ranchi
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border border-orange-100 transform hover:scale-105 transition-transform duration-300">
                <h4 className="font-bold text-orange-900 mb-4 flex items-center animate-fade-in">
                  <Clock className="h-5 w-5 mr-2 text-orange-500 animate-pulse" />
                  24×7 Service Available
                </h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { name: "Door-to-door delivery", color: "orange" },
                    { name: "Household & office transport", color: "red" },
                    { name: "Loading & unloading services", color: "yellow" },
                    { name: "Full/part load shifting", color: "pink" },
                  ].map((service, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-2 text-${service.color}-800 animate-slide-in-left`}
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <div className={`w-2 h-2 bg-${service.color}-500 rounded-full animate-pulse`} />
                      <span>{service.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                <span className="font-medium">Features:</span>
                <span>Safe delivery • No holidays • Professional team</span>
              </div>
              <Button
                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-bounce-in animation-delay-1000"
                onClick={handleWhatsApp}
              >
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
