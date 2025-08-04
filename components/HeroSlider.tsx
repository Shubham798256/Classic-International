"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Play, Star, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    image: "/slider2.jpg?height=800&width=1400",
    title: "Discover Malaysia",
    subtitle: "Experience the beauty of Southeast Asia with our exclusive packages",
    accent: "Starting from ₹9,990",
    gradient: "from-blue-950/90 via-indigo-950/85 to-purple-950/90",
  },
  {
    id: 2,
    image: "/transport4.jpg?height=800&width=1400",
    title: "Reliable Packers & Movers",
    subtitle: "Safe and secure relocation services across India",
    accent: "24×7 Available",
    gradient: "from-orange-900/80 via-red-900/70 to-pink-900/80",
  },
  {
    id: 3,
    image: "/slider3.jpg?height=800&width=1400",
    title: "Malaysia Holiday Packages",
    subtitle: "All inclusive tours with accommodation and transfers",
    accent: "Premium Experience",
    gradient: "from-emerald-900/80 via-teal-900/70 to-cyan-900/80",
  },
  {
    id: 4,
    image: "/slidert1.jpg?height=800&width=1400",
    title: "24×7 Moving Services",
    subtitle: "Door-to-door delivery from Ranchi to anywhere in India",
    accent: "Trusted by 2500+",
    gradient: "from-violet-900/80 via-purple-900/70 to-indigo-900/80",
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative h-[700px] overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />

          {/* Enhanced Animated Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`,
                }}
              />
            ))}
          </div>

          {/* Floating Geometric Shapes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-20 h-20 border-2 border-white/20 rounded-full animate-spin-slow" />
            <div className="absolute top-40 right-20 w-16 h-16 border-2 border-white/20 rotate-45 animate-bounce-slow" />
            <div className="absolute bottom-32 left-20 w-12 h-12 bg-white/10 rounded-full animate-pulse-slow" />
          </div>
        </div>
      ))}

      {/* Content with Enhanced Animations */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white max-w-5xl px-4">
          <div className="mb-6 flex items-center justify-center space-x-4 animate-fade-in-up">
            <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full hover:bg-white/30 transition-all duration-300 animate-bounce-in">
              <Star className="h-4 w-4 text-yellow-400 fill-current animate-pulse" />
              <span className="text-sm font-medium">4.9 Rating</span>
            </div>
            <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full hover:bg-white/30 transition-all duration-300 animate-bounce-in animation-delay-200">
              <Award className="h-4 w-4 text-blue-400 animate-pulse" />
              <span className="text-sm font-medium">Licensed & Certified</span>
            </div>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent animate-text-shimmer animate-fade-in-up animation-delay-300">
            {slides[currentSlide].title}
          </h2>

          <p className="text-xl md:text-2xl mb-4 text-blue-100 leading-relaxed animate-fade-in-up animation-delay-500">
            {slides[currentSlide].subtitle}
          </p>

          <div className="mb-8 animate-fade-in-up animation-delay-700">
            <span className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-6 py-2 rounded-full font-bold text-lg shadow-lg animate-pulse-glow">
              {slides[currentSlide].accent}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-1000">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-110 animate-bounce-in"
              onClick={() => window.open("https://wa.me/918789115227", "_blank")}
            >
              Get Started Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold backdrop-blur-sm bg-white/10 transition-all duration-300 transform hover:scale-110 animate-bounce-in animation-delay-200"
              onClick={() => window.open("tel:+918789115227", "_self")}
            >
              Call Now
            </Button>
          </div>
        </div>
      </div>

      {/* Enhanced Navigation Arrows */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 hover:scale-125 animate-slide-in-left"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 hover:scale-125 animate-slide-in-right"
        onClick={nextSlide}
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      {/* Enhanced Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 animate-fade-in-up animation-delay-1500">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`relative w-4 h-4 rounded-full transition-all duration-500 hover:scale-150 ${
              index === currentSlide ? "bg-white scale-125 animate-pulse-glow" : "bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => setCurrentSlide(index)}
          >
            {index === currentSlide && (
              <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-75" />
            )}
          </button>
        ))}
      </div>

      {/* Play/Pause Control */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-6 right-6 text-white hover:bg-white/20 backdrop-blur-sm rounded-full p-2 animate-fade-in"
        onClick={() => setIsPlaying(!isPlaying)}
      >
        <Play
          className={`h-5 w-5 transition-all duration-300 ${isPlaying ? "opacity-50 animate-pulse" : "opacity-100"}`}
        />
      </Button>
    </div>
  )
}
