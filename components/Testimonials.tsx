"use client"

import { useState, useEffect } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Ranchi, Jharkhand",
    service: "Malaysia Tour Package",
    rating: 5,
    review:
      "Amazing experience with Classic International! The Malaysia tour was perfectly organized. The accommodations were excellent and every detail was taken care of. Highly recommend their services!",
    package: "Majestic Malaysia Package",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Delhi",
    service: "Packers & Movers",
    rating: 5,
    review:
      "Outstanding moving service from Ranchi to Delhi! The team was professional, punctual, and handled all our belongings with care. Their 24x7 customer support kept us informed throughout.",
    package: "Complete Household Shifting",
  },
  {
    id: 3,
    name: "Anita Gupta",
    location: "Mumbai, Maharashtra",
    service: "Malaysia Tour Package",
    rating: 5,
    review:
      "Great value for money! The Essential Malaysia package exceeded our expectations. The tour guide was knowledgeable and the hotels were perfect. Will definitely book again.",
    package: "Essential Malaysia Package",
  },
  {
    id: 4,
    name: "Suresh Pandey",
    location: "Bangalore, Karnataka",
    service: "Packers & Movers",
    rating: 5,
    review:
      "Exceptional office relocation service! They completed our office move seamlessly in just 3 days. The team was highly efficient and handled all equipment with great care.",
    package: "Corporate Office Relocation",
  },
]

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  const current = testimonials[currentTestimonial]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied customers who have experienced our exceptional services
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-8">
              <div className="text-center">
                <Quote className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <div className="flex justify-center space-x-1 mb-4">{renderStars(current.rating)}</div>
                <blockquote className="text-lg text-gray-700 leading-relaxed italic mb-6">
                  "{current.review}"
                </blockquote>
                <div className="border-t pt-4">
                  <h4 className="text-lg font-bold text-gray-900">{current.name}</h4>
                  <p className="text-gray-600 text-sm mb-2">{current.location}</p>
                  <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {current.package}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md hover:shadow-lg"
            onClick={prevTestimonial}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-md hover:shadow-lg"
            onClick={nextTestimonial}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentTestimonial ? "bg-blue-600" : "bg-gray-300"
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <div className="flex flex-wrap justify-center items-center gap-6 opacity-70">
            <div className="text-lg font-bold text-gray-500">4.9★ Rating</div>
            <div className="text-lg font-bold text-gray-500">2500+ Reviews</div>
            <div className="text-lg font-bold text-gray-500">99% Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}
