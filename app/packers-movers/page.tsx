"use client"

import Image from "next/image"
import { Truck, Shield, MapPin, CheckCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    icon: <Truck className="h-8 w-8" />,
    title: "Household Shifting",
    description: "Complete household goods transportation with careful packing and safe delivery",
  },
  {
    icon: <MapPin className="h-8 w-8" />,
    title: "Office Relocation",
    description: "Professional office moving services with minimal downtime and secure handling",
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Loading & Unloading",
    description: "Expert loading and unloading services with proper equipment and trained staff",
  },
  {
    icon: <CheckCircle className="h-8 w-8" />,
    title: "Fitting Services",
    description: "Professional fitting and installation services at your new location",
  },
]

const features = [
  "24×7 Service Available",
  "No Holidays - Always Ready",
  "Door-to-Door Delivery",
  "Pan-India Coverage",
  "Full Load & Part Load Options",
  "Safe & Secure Transportation",
  "Trained Professional Team",
  "Competitive Pricing",
]

export default function PackersMovers() {
  const handleWhatsApp = (service: string) => {
    const message = `Hi! I need ${service} from Ranchi. Please provide a quote and more details.`
    window.open(`https://wa.me/918789115227?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Packers & Movers</h1>
            <p className="text-xl md:text-2xl mb-6">Reliable relocation services from Ranchi to all over India</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                24×7 Service
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                No Holidays
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Pan-India Coverage
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Moving Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional packing and moving services with complete safety and reliability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-orange-100 text-orange-600 p-4 rounded-full w-fit">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">{service.description}</CardDescription>
                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700"
                    onClick={() => handleWhatsApp(service.title)}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features Grid */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Choose Us?</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Process Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Moving Process</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Free Survey & Quote</h4>
                    <p className="text-gray-600">
                      Our team visits your location for assessment and provides a detailed quote
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Professional Packing</h4>
                    <p className="text-gray-600">
                      Careful packing using quality materials to ensure safety of your belongings
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Safe Transportation</h4>
                    <p className="text-gray-600">
                      Secure loading and transportation with GPS tracking for your peace of mind
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Delivery & Unpacking</h4>
                    <p className="text-gray-600">Timely delivery and unpacking services at your new destination</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Moving Process"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg p-12">
            <h3 className="text-3xl font-bold mb-4">Ready to Move?</h3>
            <p className="text-xl mb-6">Get a free quote for your relocation needs. Available 24×7, no holidays!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={() => handleWhatsApp("Moving Services Quote")}>
                Get Free Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-600 bg-transparent"
                onClick={() => window.open("tel:+918789115227", "_self")}
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Detailed Services */}
      <div className="mt-20">
        <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Comprehensive Moving Solutions</h3>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h4 className="text-2xl font-semibold text-orange-800 mb-6">Household Relocation Services</h4>
            <div className="space-y-4">
              {[
                {
                  title: "Complete Home Shifting",
                  description:
                    "End-to-end household goods transportation with professional packing and unpacking services.",
                },
                {
                  title: "Furniture Moving",
                  description:
                    "Specialized handling of furniture items including disassembly, packing, and reassembly at destination.",
                },
                {
                  title: "Appliance Relocation",
                  description:
                    "Safe transportation of electronic appliances with proper cushioning and climate control.",
                },
                {
                  title: "Fragile Items Handling",
                  description:
                    "Extra care for delicate items like glassware, artwork, and antiques with custom packaging.",
                },
                {
                  title: "Vehicle Transportation",
                  description: "Car and bike transportation services with enclosed carriers for maximum protection.",
                },
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                  <h5 className="font-semibold text-gray-900 mb-2">{service.title}</h5>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-semibold text-orange-800 mb-6">Commercial Moving Services</h4>
            <div className="space-y-4">
              {[
                {
                  title: "Office Relocation",
                  description: "Complete office shifting with minimal business disruption and systematic planning.",
                },
                {
                  title: "IT Equipment Moving",
                  description: "Specialized handling of computers, servers, and sensitive electronic equipment.",
                },
                {
                  title: "Industrial Shifting",
                  description:
                    "Heavy machinery and industrial equipment relocation with proper permits and safety measures.",
                },
                {
                  title: "Warehouse Relocation",
                  description: "Large-scale warehouse shifting with inventory management and systematic organization.",
                },
                {
                  title: "Corporate Transfers",
                  description: "Employee relocation services for corporate transfers with end-to-end support.",
                },
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                  <h5 className="font-semibold text-gray-900 mb-2">{service.title}</h5>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Coverage Areas */}
      <div className="mt-20 bg-orange-50 rounded-lg p-12">
        <h3 className="text-3xl font-bold text-orange-900 mb-8 text-center">Our Service Coverage</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <h4 className="text-xl font-semibold text-orange-800 mb-4">From Ranchi To</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-orange-700">
              <div>Delhi</div>
              <div>Mumbai</div>
              <div>Bangalore</div>
              <div>Chennai</div>
              <div>Kolkata</div>
              <div>Hyderabad</div>
              <div>Pune</div>
              <div>Ahmedabad</div>
              <div>Jaipur</div>
              <div>Lucknow</div>
              <div>Patna</div>
              <div>Bhubaneswar</div>
            </div>
          </div>
          <div className="text-center">
            <h4 className="text-xl font-semibold text-orange-800 mb-4">Within Jharkhand</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-orange-700">
              <div>Jamshedpur</div>
              <div>Dhanbad</div>
              <div>Bokaro</div>
              <div>Deoghar</div>
              <div>Hazaribagh</div>
              <div>Giridih</div>
              <div>Ramgarh</div>
              <div>Medininagar</div>
              <div>Chaibasa</div>
              <div>Dumka</div>
              <div>Sahibganj</div>
              <div>Pakur</div>
            </div>
          </div>
          <div className="text-center">
            <h4 className="text-xl font-semibold text-orange-800 mb-4">Special Routes</h4>
            <div className="space-y-2 text-sm text-orange-700">
              <div>Ranchi ↔ NCR Region</div>
              <div>Ranchi ↔ IT Cities</div>
              <div>Ranchi ↔ Metro Cities</div>
              <div>Ranchi ↔ Tier-2 Cities</div>
              <div>Interstate Transfers</div>
              <div>Remote Locations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Safety & Insurance */}
      <div className="mt-20">
        <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Safety & Insurance Coverage</h3>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h4 className="text-2xl font-semibold text-gray-800 mb-6">Comprehensive Protection</h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 text-green-600 p-2 rounded-full">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Transit Insurance</h5>
                  <p className="text-gray-600">
                    Complete coverage for your belongings during transportation with claim support.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Quality Packing Materials</h5>
                  <p className="text-gray-600">
                    Premium packing materials including bubble wrap, corrugated boxes, and protective padding.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 text-purple-600 p-2 rounded-full">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">GPS Tracking</h5>
                  <p className="text-gray-600">
                    Real-time tracking of your shipment with regular updates on location and status.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-96">
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Safety and Insurance"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Pricing Information */}
      <div className="mt-20 bg-gray-100 rounded-lg p-12">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Transparent Pricing</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Local Shifting</h4>
            <div className="text-3xl font-bold text-orange-600 mb-2">₹3,000+</div>
            <p className="text-gray-600 mb-4">Within Ranchi city limits</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 1-2 BHK apartments</li>
              <li>• Basic packing included</li>
              <li>• Same day delivery</li>
              <li>• Loading & unloading</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-6 text-center border-2 border-orange-500">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Interstate Moving</h4>
            <div className="text-3xl font-bold text-orange-600 mb-2">₹8,000+</div>
            <p className="text-gray-600 mb-4">To major Indian cities</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 2-3 BHK households</li>
              <li>• Premium packing</li>
              <li>• Insurance coverage</li>
              <li>• Door-to-door service</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Commercial Moving</h4>
            <div className="text-3xl font-bold text-orange-600 mb-2">₹15,000+</div>
            <p className="text-gray-600 mb-4">Office & business relocation</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Complete office setup</li>
              <li>• IT equipment handling</li>
              <li>• Minimal downtime</li>
              <li>• Project management</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-600 mt-6">
          *Prices may vary based on distance, volume, and specific requirements. Contact us for accurate quotes.
        </p>
      </div>
    </div>
  )
}
