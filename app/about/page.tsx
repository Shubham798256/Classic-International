import Image from "next/image"
import { Award, Globe, Shield, Heart, Star, Users, MapPin, Clock, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const values = [
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Customer First",
    description: "We prioritize our customers' needs and satisfaction above everything else.",
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Trust & Reliability",
    description: "Building lasting relationships through honest and dependable services.",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "Excellence",
    description: "Committed to delivering the highest quality in everything we do.",
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Global Reach",
    description: "Connecting Ranchi to the world with our comprehensive services.",
  },
]

const stats = [
  { number: "2500+", label: "Happy Customers", description: "Satisfied clients across India" },
  { number: "150+", label: "Tour Destinations", description: "Domestic & international locations" },
  { number: "5000+", label: "Successful Relocations", description: "Safe & timely deliveries" },
  { number: "4.9/5", label: "Customer Rating", description: "Based on verified reviews" },
]

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Hero Section with Image */}
      <div className="relative h-[500px] bg-gradient-to-r from-indigo-600 to-purple-600 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=500&width=1200"
            alt="Classic International Office"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-purple-900/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-3xl">
            <div className="flex items-center space-x-3 mb-6">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Est. 2018
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Ranchi, Jharkhand
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Classic International</h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Your trusted partner for exceptional travel experiences and seamless relocations across India and beyond.
            </p>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Star className="h-6 w-6 text-yellow-400 fill-current" />
                <span className="text-lg font-semibold">4.9 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-blue-300" />
                <span className="text-lg font-semibold">2500+ Customers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Story Section with Our Journey Image */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Journey</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2018 in the heart of Ranchi, Jharkhand, Classic International began with a simple vision:
                  to make travel dreams accessible and relocations stress-free for everyone.
                </p>
                <p>
                  What started as a small local business has grown into a trusted name across India, serving thousands
                  of customers with our premium tour packages and professional moving services.
                </p>
                <p>
                  Our commitment to excellence, customer satisfaction, and innovative solutions has made us the
                  preferred choice for families, businesses, and travelers seeking reliable and memorable experiences.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">6+</div>
                  <div className="text-sm text-blue-800">Years of Excellence</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">99%</div>
                  <div className="text-sm text-green-800">Customer Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/ceo.jpg?height=400&width=600"
                  alt="Classic International Journey - Team Working Together"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Licensed & Certified</div>
                    <div className="text-sm text-gray-600">Government Approved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-white mb-4">Our Achievements</h3>
              <p className="text-xl text-blue-100">Numbers that speak for our commitment and success</p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center text-white">
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                    <div className="text-xl font-semibold mb-2">{stat.label}</div>
                    <div className="text-blue-100 text-sm">{stat.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Values Section without Images */}
          <div className="mb-20">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Core Values</h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The principles that guide everything we do at Classic International
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-blue-100 text-blue-600 p-4 rounded-full w-fit">{value.icon}</div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">{value.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Prime Location Section with Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative">
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/office.jpg?height=400&width=600"
                  alt="Classic International Prime Location - Office Building"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 text-green-600 p-2 rounded-full">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Prime Location</div>
                    <div className="text-sm text-gray-600">Harmu Bypass Road</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Strategic Location</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Easily Accessible</h4>
                    <p className="text-gray-600">
                      Located on Harmu Bypass Road, our office is easily accessible from all parts of Ranchi city with
                      excellent connectivity.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 text-green-600 p-2 rounded-full">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Convenient Timing</h4>
                    <p className="text-gray-600">
                      Open 6 days a week with flexible timing to accommodate our customers' busy schedules.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 text-purple-600 p-2 rounded-full">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Professional Environment</h4>
                    <p className="text-gray-600">
                      Modern office space designed for comfortable customer consultations and efficient service
                      delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900 flex items-center">
                  <Star className="mr-3 h-6 w-6" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-800 leading-relaxed">
                  To provide exceptional tour & tourism and packers & movers services that create memorable experiences
                  and stress-free relocations. We strive to connect people with their dreams and destinations while
                  ensuring their belongings reach safely to their new homes.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-900 flex items-center">
                  <Globe className="mr-3 h-6 w-6" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-800 leading-relaxed">
                  To become the most trusted and preferred service provider for tour & tourism and relocation services
                  in Eastern India. We envision expanding our reach while maintaining our commitment to quality, safety,
                  and customer satisfaction.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
