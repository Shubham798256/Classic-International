"use client"

import { useState, useEffect, useRef } from "react"
import { TrendingUp, MapPin, Users, Star } from "lucide-react"

const stats = [
  {
    icon: <Users className="h-8 w-8" />,
    number: 2500,
    suffix: "+",
    label: "Happy Customers",
    description: "Satisfied clients across India",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <MapPin className="h-8 w-8" />,
    number: 150,
    suffix: "+",
    label: "Destinations Covered",
    description: "Domestic & international locations",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    number: 5000,
    suffix: "+",
    label: "Successful Relocations",
    description: "Safe & timely deliveries",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: <Star className="h-8 w-8" />,
    number: 4.9,
    suffix: "/5",
    label: "Customer Rating",
    description: "Based on verified reviews",
    color: "from-purple-500 to-pink-500",
  },
]

function AnimatedCounter({ end, suffix, duration = 2000 }: { end: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const startValue = 0
    const endValue = end

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = startValue + (endValue - startValue) * easeOutQuart

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold">
      {count.toFixed(end % 1 !== 0 ? 1 : 0)}
      {suffix}
    </div>
  )
}

export default function CompanyStats() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full animate-float" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-white/10 rounded-full animate-float animation-delay-2000" />
        <div className="absolute top-1/2 left-0 w-32 h-32 bg-white/10 rounded-full animate-float animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-text-shimmer">
            Trusted by Thousands Across India
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            Our numbers speak for themselves - years of dedicated service and countless satisfied customers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center text-white transform hover:scale-110 transition-all duration-500 animate-slide-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/30 transition-all duration-300 group">
                <div
                  className={`bg-gradient-to-r ${stat.color} text-white p-4 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 animate-bounce-in`}
                >
                  {stat.icon}
                </div>
                <div className="mb-2">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-xl font-semibold mb-2 animate-fade-in animation-delay-500">{stat.label}</div>
                <div className="text-blue-100 text-sm animate-fade-in animation-delay-700">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Achievement Badges */}
        <div className="mt-16 flex justify-center space-x-8 animate-fade-in-up animation-delay-1000">
          <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-semibold animate-bounce-in">
            🏆 Industry Leader
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-semibold animate-bounce-in animation-delay-200">
            ⭐ Top Rated Service
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-semibold animate-bounce-in animation-delay-400">
            🚀 Fast Growing
          </div>
        </div>
      </div>
    </section>
  )
}
