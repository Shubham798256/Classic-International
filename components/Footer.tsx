"use client"

import Link from "next/link"
import { MapPin, Phone, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const handleCertificateDownload = () => {
    // In a real application, this would download the actual certificate
    alert("Certificate download will be implemented with the actual PDF file.")
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 text-white p-3 rounded-lg">
                <MapPin className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Classic International</h3>
                <p className="text-gray-300">Your Trusted Travel & Moving Partner</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Established in Ranchi, Jharkhand, Classic International has been serving customers with exceptional tour &
              tourism and packers & movers services. We are committed to making your travel dreams come true and your
              relocation stress-free with our professional, reliable, and customer-centric approach.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span className="text-sm">
                  Harmu Bypass Road, opposite Power House, Ranchi - 834002, Jharkhand, India
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <div>
                  <span className="text-sm font-medium">+91 8789115227</span>
                  <span className="text-xs text-gray-400 ml-2">(24×7 for Moving Services)</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span className="text-sm">info@classicinternational.com</span>
              </div>
            </div>
          </div>

          {/* Tour Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Tour & Tourism</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/tour-tourism" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Malaysia Packages
                </Link>
              </li>
              <li>
                <span className="text-gray-300 text-sm">International Tours</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Domestic Packages</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Honeymoon Specials</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Group Tours</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Corporate Travel</span>
              </li>
            </ul>

            <h5 className="text-md font-semibold mt-6 mb-3">Popular Destinations</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Kuala Lumpur</li>
              <li>• Langkawi Island</li>
              <li>• Penang</li>
              <li>• Cameron Highlands</li>
            </ul>
          </div>

          {/* Moving Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Packers & Movers</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/packers-movers" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Household Shifting
                </Link>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Office Relocation</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Vehicle Transportation</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Warehouse Shifting</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Industrial Moving</span>
              </li>
              <li>
                <span className="text-gray-300 text-sm">Packing Services</span>
              </li>
            </ul>

            <h5 className="text-md font-semibold mt-6 mb-3">Service Areas</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Pan-India Coverage</li>
              <li>• Ranchi to All Cities</li>
              <li>• Local Shifting</li>
              <li>• Interstate Moving</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <h5 className="font-semibold mb-3">Business Hours</h5>
              <div className="text-sm text-gray-300 space-y-1">
                <div>Tour Services: Mon-Sat, 9:00 AM - 7:00 PM</div>
                <div>Moving Services: 24×7 Available</div>
                <div>Emergency Support: Always Available</div>
              </div>
            </div>

            <div className="text-center">
              <div className="flex justify-center space-x-4 mb-4">
                <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Licensed & Certified
                </div>
                <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Insured Services
                </div>
              </div>
              <Button
                onClick={handleCertificateDownload}
                variant="outline"
                size="sm"
                className="text-white border-white hover:bg-white hover:text-gray-900 bg-transparent"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Certificate
              </Button>
            </div>

            <div className="text-right">
              <h5 className="font-semibold mb-3">Quick Links</h5>
              <div className="space-y-2">
                <div>
                  <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">
                    About Us
                  </Link>
                </div>
                <div>
                  <Link href="/gallery" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Gallery
                  </Link>
                </div>
                <div>
                  <Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                    Contact Us
                  </Link>
                </div>
                <div>
                  <span className="text-gray-300 text-sm">Privacy Policy</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8 pt-8 border-t border-gray-800">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Classic International. All rights reserved. | Designed for excellence in tour
              & tourism and relocation services.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
