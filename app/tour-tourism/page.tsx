"use client"

import Image from "next/image"
import { MapPin, Clock, Star, CheckCircle, Heart, Award, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


const packages = [
  {
    id: 1,
    name: "Essential Malaysia",
    price: "₹9,990",
    duration: "4 Days / 3 Nights",
    image: "/slider5.jpg?height=300&width=400",
    highlights: ["Kuala Lumpur City Tour", "Petronas Twin Towers", "Batu Caves", "Local Markets"],
    rating: 4.5,
  },
  {
    id: 2,
    name: "Malaysian Escape",
    price: "₹17,990",
    duration: "6 Days / 5 Nights",
    image: "/penang.avif?height=300&width=400",
    highlights: ["Kuala Lumpur & Genting", "Cameron Highlands", "Penang Island", "Cultural Experiences"],
    rating: 4.7,
  },
  {
    id: 3,
    name: "Majestic Malaysia",
    price: "₹21,990",
    duration: "7 Days / 6 Nights",
    image: "/island.jpg?height=300&width=400",
    highlights: ["Kuala Lumpur Premium", "Langkawi Island", "Malacca Heritage", "Luxury Accommodations"],
    rating: 4.8,
  },
  {
    id: 4,
    name: "Best of Malaysia",
    price: "₹24,990",
    duration: "8 Days / 7 Nights",
    image: "/twin.avif?height=300&width=400",
    highlights: ["Complete Malaysia Tour", "Borneo Adventure", "Island Hopping", "Cultural Immersion"],
    rating: 4.9,
  },
]

const inclusions = [
  "Accommodation in 3-4 star hotels",
  "Daily breakfast",
  "Airport transfers",
  "Sightseeing as per itinerary",
  "Professional tour guide",
  "All taxes and service charges",
]

export default function TourTourism() {
  const handleWhatsApp = (packageName: string) => {
    const message = `Hi! I'm interested in the ${packageName} tour package. Please provide more details.`
    window.open(`https://wa.me/918789115227?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="absolute inset-0 bg-blue-950 bg-opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Tour & Tourism</h1>
            <p className="text-xl md:text-2xl mb-6">Discover the world with our exclusive travel packages</p>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              We operate tours all over the world
            </Badge>
          </div>
        </div>
      </div>

      {/* Malaysia Packages Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Malaysia Summer Holiday Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the beauty and culture of Malaysia with our carefully crafted tour packages
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {packages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  <Image src={pkg.image || "/placeholder.svg"} alt={pkg.name} fill className="object-cover" />
                  <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{pkg.rating}</span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <CardDescription className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{pkg.duration}</span>
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-2xl font-bold text-blue-600">{pkg.price}</div>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {pkg.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <MapPin className="h-3 w-3 text-blue-500" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => handleWhatsApp(pkg.name)}>
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Package Inclusions */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Package Inclusions</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {inclusions.map((inclusion, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">{inclusion}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Our Malaysia Packages */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8 mb-16">
            <h3 className="text-3xl font-bold text-blue-900 mb-8 text-center">Why Choose Our Malaysia Packages?</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full w-fit mx-auto mb-4">
                  <Heart className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold text-blue-800 mb-3">Personalized Experience</h4>
                <p className="text-blue-700">
                  Every package is carefully designed to provide you with authentic Malaysian experiences, from cultural
                  immersion to breathtaking natural beauty.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 text-green-600 p-4 rounded-full w-fit mx-auto mb-4">
                  <Award className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold text-green-800 mb-3">Award-Winning Service</h4>
                <p className="text-green-700">
                  Our commitment to excellence has earned us recognition and countless satisfied customers who return to
                  us for their travel needs.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 text-purple-600 p-4 rounded-full w-fit mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-semibold text-purple-800 mb-3">Expert Local Guides</h4>
                <p className="text-purple-700">
                  Our experienced local guides ensure you discover hidden gems and experience Malaysia like a local,
                  creating memories that last a lifetime.
                </p>
              </div>
            </div>
          </div>

          {/* Customer Success Stories */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Customer Success Stories</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-600">5.0 Rating</span>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "The Best of Malaysia package was absolutely incredible! Every moment was perfectly planned, from the
                  stunning Langkawi beaches to the cultural experiences in KL. Classic International made our
                  anniversary trip unforgettable!"
                </p>
                <p className="text-sm font-semibold text-blue-600">- Meera & Raj Singh, Kolkata</p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-600">5.0 Rating</span>
                </div>
                <p className="text-gray-700 italic mb-4">
                  "Amazing value for money with the Essential Malaysia package! The hotels were comfortable, the food
                  was delicious, and our guide was fantastic. We're already planning our next trip with Classic
                  International!"
                </p>
                <p className="text-sm font-semibold text-green-600">- Priya Sharma Family, Ranchi</p>
              </div>
            </div>
          </div>

          {/* Destination Highlights */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Malaysia Destination Highlights</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Kuala Lumpur",
                  image: "/twin.avif?height=300&width=400",
                  description:
                    "Modern metropolis with iconic Petronas Towers, vibrant street food, and cultural diversity.",
                },
                {
                  name: "Langkawi",
                  image: "/bird.webp?height=300&width=400",
                  description: "Tropical paradise with pristine beaches, cable car rides, and duty-free shopping.",
                },
                {
                  name: "Penang",
                  image: "/penang.avif?height=300&width=400",
                  description: "UNESCO World Heritage site with colonial architecture and famous street food.",
                },
                {
                  name: "Cameron Highlands",
                  image: "/iland.jpg?height=300&width=400",
                  description: "Cool hill station with tea plantations, strawberry farms, and scenic landscapes.",
                },
                {
                  name: "Malacca",
                  image: "/malacca.webp?height=300&width=400",
                  description: "Historic city with Portuguese, Dutch, and British colonial influences.",
                },
                {
                  name: "Genting Highlands",
                  image: "/slider5.jpg?height=300&width=400",
                  description: "Entertainment hub with theme parks, casinos, and cool mountain weather.",
                },
              ].map((destination, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-48">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{destination.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{destination.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Global Tours Section */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12">
            <h3 className="text-3xl font-bold mb-4">Explore the World with Us</h3>
            <p className="text-xl mb-6">
              We operate tours all over the world - from Asia to Europe, America to Australia
            </p>
            <Button size="lg" variant="secondary" onClick={() => handleWhatsApp("International Tour Packages")}>
              Explore Global Packages
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
