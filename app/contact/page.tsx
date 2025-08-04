"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Navigation, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Hi! I'm ${formData.name}. I'm interested in ${formData.service}. ${formData.message} Please contact me at ${formData.phone} or ${formData.email}.`
    window.open(`https://wa.me/918789115227?text=${encodeURIComponent(whatsappMessage)}`, "_blank")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Hero Section with Image */}
      <div className="relative h-[400px] bg-gradient-to-r from-green-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=400&width=1200"
            alt="Contact Classic International"
            fill
            className="object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-blue-900/80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              Ready to plan your next adventure or need reliable moving services? We're here to help make it happen.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Phone className="h-5 w-5" />
                <span className="font-semibold">24×7 Available</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <MessageCircle className="h-5 w-5" />
                <span className="font-semibold">Instant Response</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information with Images */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Let's Connect</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Whether you're planning your dream vacation or need professional moving services, our team is ready to
                  assist you with personalized solutions.
                </p>
              </div>

              {/* Office Image */}
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg mb-8">
                <Image
                  src="/office.jpg?height=300&width=500"
                  alt="Classic International Office"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">Our Office</h3>
                  <p className="text-sm">Visit us for personalized consultation</p>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Visit Our Office</CardTitle>
                        <CardDescription>Come meet us in person</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      Harmu Bypass Road, opposite Power House
                      <br />
                      Ranchi - 834002, Jharkhand, India
                    </p>
                    <div className="mt-4 flex items-center space-x-2 text-sm text-blue-600">
                      <Navigation className="h-4 w-4" />
                      <span>Easy to locate with ample parking</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Call Us Anytime</CardTitle>
                        <CardDescription>24×7 support available</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-gray-900 mb-2">+91 8789115227</p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Tour Services: Mon-Sat, 9:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Moving Services: 24×7 Available</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">Email Us</CardTitle>
                        <CardDescription>Quick response guaranteed</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold text-gray-900 mb-2">info@classicinternational.com</p>
                    <p className="text-sm text-gray-600">We typically respond within 2 hours during business hours</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Enhanced Contact Form */}
            <div>
              <Card className="shadow-2xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                  <CardTitle className="text-2xl flex items-center">
                    <Send className="mr-3 h-6 w-6" />
                    Send Us a Message
                  </CardTitle>
                  <CardDescription className="text-blue-100">
                    Fill out the form below and we'll get back to you as soon as possible
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
                          Full Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="mt-2 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="mt-2 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-2 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="service" className="text-sm font-semibold text-gray-700">
                        Service Interested In *
                      </Label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleInputChange}
                        className="mt-2 w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option value="Malaysia Tour Package">Malaysia Tour Package</option>
                        <option value="International Tours">International Tours</option>
                        <option value="Household Shifting">Household Shifting</option>
                        <option value="Office Relocation">Office Relocation</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-sm font-semibold text-gray-700">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        className="mt-2 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                        placeholder="Please provide details about your requirements, preferred dates, budget, etc."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Send Message via WhatsApp
                    </Button>
                  </form>

                  <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2 text-green-800">
                      <MessageCircle className="h-5 w-5" />
                      <span className="font-semibold">Quick Response Guarantee</span>
                    </div>
                    <p className="text-sm text-green-700 mt-1">
                      We'll respond to your message within 30 minutes during business hours!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Enhanced Google Maps Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Find Us on Map</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Located in the heart of Ranchi with easy access and convenient parking facilities
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-full w-fit mx-auto">
                    <Building className="h-6 w-6" />
                  </div>
                  <CardTitle>Prime Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Easily accessible from all parts of Ranchi city</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="bg-green-100 text-green-600 p-3 rounded-full w-fit mx-auto">
                    <Navigation className="h-6 w-6" />
                  </div>
                  <CardTitle>Easy Navigation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Clear landmarks and GPS coordinates available</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="bg-purple-100 text-purple-600 p-3 rounded-full w-fit mx-auto">
                    <Clock className="h-6 w-6" />
                  </div>
                  <CardTitle>Convenient Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">Open 6 days a week with flexible timing</p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.123456789!2d85.3101379!3d23.3634255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzQ4LjMiTiA4NcKwMTgnMzYuNSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Classic International Location"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
