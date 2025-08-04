"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Camera, Play, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const galleryPreview = [
  {
    id: 1,
    src: "/twin.avif?height=400&width=500",
    alt: "Kuala Lumpur Petronas Towers",
    title: "Petronas Twin Towers",
    category: "Tourism",
    location: "Kuala Lumpur",
  },
  {
    id: 2,
    src: "/transport5.jpg?height=400&width=500",
    alt: "Professional Packing Services",
    title: "Professional Packing",
    category: "Moving",
    location: "Ranchi",
  },
  {
    id: 3,
    src: "/island.jpg?height=400&width=500",
    alt: "Langkawi Island Beach",
    title: "Langkawi Island",
    category: "Tourism",
    location: "Malaysia",
  },
  {
    id: 4,
    src: "/transport1.jpg?height=400&width=500",
    alt: "Safe Loading Services",
    title: "Safe Loading",
    category: "Moving",
    location: "Pan-India",
  },
  {
    id: 5,
    src: "/iland.jpg?height=400&width=500",
    alt: "Cameron Highlands Tea Plantation",
    title: "Cameron Highlands",
    category: "Tourism",
    location: "Malaysia",
  },
  {
    id: 6,
    src: "/transport2.jpg?height=400&width=500",
    alt: "Professional Moving Team",
    title: "Expert Team",
    category: "Moving",
    location: "Professional",
  },
]

export default function GalleryPreview() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl shadow-lg">
              <Camera className="h-8 w-8" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Visual Stories
            </h2>
          </div>
          <p className="text-xl text-purple-200 max-w-4xl mx-auto leading-relaxed">
            Immerse yourself in our world of breathtaking destinations and professional excellence. Every image tells a
            story of quality, care, and unforgettable experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {galleryPreview.map((image, index) => (
            <Card
              key={image.id}
              className="overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer border-0 bg-white/10 backdrop-blur-sm hover:bg-white/20"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-bold text-white backdrop-blur-sm ${
                      image.category === "Tourism"
                        ? "bg-gradient-to-r from-blue-500/80 to-cyan-500/80"
                        : "bg-gradient-to-r from-orange-500/80 to-red-500/80"
                    }`}
                  >
                    {image.category}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <Eye className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-xl mb-2">{image.title}</h3>
                  <p className="text-purple-200 text-sm">{image.location}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-white/10 to-purple-500/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-6">Explore Our Complete Collection</h3>
            <p className="text-purple-200 mb-8 text-lg">
              Discover hundreds of stunning visuals showcasing our premium services and destinations
            </p>
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 text-lg font-semibold shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
              >
                <Play className="mr-2 h-5 w-5" />
                View Complete Gallery
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Enhanced Gallery Stats */}
        <div className="mt-20 grid md:grid-cols-4 gap-8">
          {[
            { number: "500+", label: "Travel Photos", icon: Camera, color: "from-blue-500 to-cyan-500" },
            { number: "300+", label: "Moving Projects", icon: Eye, color: "from-orange-500 to-red-500" },
            { number: "50+", label: "Destinations", icon: Play, color: "from-green-500 to-emerald-500" },
            { number: "1000+", label: "Happy Moments", icon: ArrowRight, color: "from-purple-500 to-pink-500" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${stat.color} mb-4`}
              >
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-purple-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
