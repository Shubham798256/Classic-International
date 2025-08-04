"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const galleryImages = {
  tourism: [
    {
      id: 1,
      src: "/twin.avif", 
      alt: "Kuala Lumpur Petronas Towers",
      title: "Petronas Twin Towers, Kuala Lumpur",
    },
    {
      id: 2,
      src: "/island.jpg",
      alt: "Langkawi Island",
      title: "Beautiful Langkawi Island",
    },
    {
      id: 3,
      src: "/penang.avif",
      alt: "Penang Georgetown",
      title: "Historic Georgetown, Penang",
    },
    {
      id: 4,
      src: "/tour5.jpg",
      alt: "Cameron Highlands",
      title: "Sitting Area",
    },
    {
      id: 5,
      src: "/tour4.jpg",
      alt: "Batu Caves",
      title: "Swimming pool",
    },
    {
      id: 6,
      src: "/tour1.jpg",
      alt: "Rooms",
      title: "Rooms",
    },
  ],
  moving: [
    {
      id: 7,
      src: "/transport5.jpg",
      alt: "Professional Packing",
      title: "Professional Packing Services",
    },
    {
      id: 8,
      src: "/transport1.jpg",
      alt: "Loading Services",
      title: "Expert Loading Services",
    },
    {
      id: 9,
      src: "/transport3.jpg",
      alt: "Office Relocation",
      title: "Office Relocation Services",
    },
    {
      id: 10,
      src: "/transport4.jpg",
      alt: "Safe Delivery",
      title: "Safe Delivery at Destination",
    },
    {
      id: 11,
      src: "/transport2.jpg",
      alt: "Professional Team",
      title: "Our Professional Team",
    },
    {
      id: 12,
      src: "/transport6.jpg",
      alt: "Moving Fleet",
      title: "Our Modern Fleet",
    },
  ],
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<"tourism" | "moving">("tourism")
  const [lightboxImage, setLightboxImage] = useState<number | null>(null)

  const currentImages = galleryImages[activeCategory]

  const openLightbox = (imageId: number) => {
    setLightboxImage(imageId)
  }

  const closeLightbox = () => {
    setLightboxImage(null)
  }

  const navigateLightbox = (direction: "prev" | "next") => {
    if (lightboxImage === null) return

    const currentIndex = currentImages.findIndex((img) => img.id === lightboxImage)
    let newIndex

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : currentImages.length - 1
    } else {
      newIndex = currentIndex < currentImages.length - 1 ? currentIndex + 1 : 0
    }

    setLightboxImage(currentImages[newIndex].id)
  }

  const currentLightboxImage = currentImages.find((img) => img.id === lightboxImage)

  // Split the images into two groups for the 'tourism' category only
  const topImages = currentImages.slice(0, 3)
  const bottomImages = currentImages.slice(3)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Gallery</h1>
            <p className="text-xl md:text-2xl">Explore our tour destinations and moving services</p>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-lg p-2 shadow-lg">
              <Button
                variant={activeCategory === "tourism" ? "default" : "ghost"}
                onClick={() => setActiveCategory("tourism")}
                className="mr-2"
              >
                Tour & Tourism
              </Button>
              <Button
                variant={activeCategory === "moving" ? "default" : "ghost"}
                onClick={() => setActiveCategory("moving")}
              >
                Packers & Movers
              </Button>
            </div>
          </div>

          {/* Conditional Rendering for Gallery Grid */}
          {activeCategory === "tourism" ? (
            <>
              {/* Places Section */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Places</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topImages.map((image) => (
                    <div
                      key={image.id}
                      className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                      onClick={() => openLightbox(image.id)}
                    >
                      <div className="relative h-64">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <h3 className="text-white font-semibold">{image.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Hotels Section */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Hotels</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bottomImages.map((image) => (
                    <div
                      key={image.id}
                      className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                      onClick={() => openLightbox(image.id)}
                    >
                      <div className="relative h-64">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <h3 className="text-white font-semibold">{image.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            // Single grid for Packers & Movers
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentImages.map((image) => (
                <div
                  key={image.id}
                  className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                  onClick={() => openLightbox(image.id)}
                >
                  <div className="relative h-64">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <h3 className="text-white font-semibold">{image.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && currentLightboxImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div className="relative max-w-4xl max-h-full p-4">
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 text-white hover:bg-white hover:bg-opacity-20 z-10"
              onClick={closeLightbox}
            >
              <X className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white hover:bg-opacity-20"
              onClick={() => navigateLightbox("prev")}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white hover:bg-opacity-20"
              onClick={() => navigateLightbox("next")}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <div className="relative">
              <Image
                src={currentLightboxImage.src || "/placeholder.svg"}
                alt={currentLightboxImage.alt}
                width={800}
                height={600}
                className="max-w-full max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <h3 className="text-white text-xl font-semibold">{currentLightboxImage.title}</h3>
                <Badge variant="secondary" className="mt-2">
                  {currentLightboxImage.category || (activeCategory === "tourism" ? "Tour & Tourism" : "Packers & Movers")}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}