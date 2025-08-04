"use client"

import { Download, Award, CheckCircle, FileText, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Certificate() {
  const handleDownload = () => {
    // In a real application, this would download the actual certificate PDF
    alert("Certificate download will be implemented with the actual PDF file. Please contact us for the certificate.")
  }

  const certifications = [
    {
      title: "Udyam Registration Certificate",
      description: "Official registration under the Ministry of Micro, Small and Medium Enterprises",
      status: "Active",
      validUntil: "Valid until renewed",
    },
    {
      title: "Tourism License",
      description: "Licensed tour operator for domestic and international travel services",
      status: "Active",
      validUntil: "Valid until 2025",
    },
    {
      title: "Transport License",
      description: "Authorized for goods transportation and logistics services",
      status: "Active",
      validUntil: "Valid until 2024",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="absolute inset-0 bg-black bg-opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Certificates</h1>
            <p className="text-xl md:text-2xl">Our official certifications and licenses</p>
          </div>
        </div>
      </div>

      {/* Certificates Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Official Certifications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Classic International is a legally registered and certified company with all necessary licenses to operate
              tour & tourism and packers & movers services.
            </p>
          </div>

          {/* Main Certificate Download */}
          <Card className="mb-8 border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50">
            <CardHeader className="text-center">
              <div className="mx-auto bg-emerald-100 text-emerald-600 p-4 rounded-full w-fit mb-4">
                <Award className="h-12 w-12" />
              </div>
              <CardTitle className="text-2xl text-emerald-900">Udyam Registration Certificate</CardTitle>
              <CardDescription className="text-emerald-700">
                Official registration certificate from the Ministry of MSME, Government of India
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Verified and Active Registration</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">PDF Format Available</span>
                </div>
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" onClick={handleDownload}>
                  <Download className="mr-2 h-5 w-5" />
                  Download Certificate
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Other Certifications */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">Other Licenses & Certifications</h3>
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{cert.title}</CardTitle>
                      <CardDescription className="mt-2">{cert.description}</CardDescription>
                    </div>
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {cert.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>{cert.validUntil}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Our Certifications Matter</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-full w-fit mx-auto mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Legal Compliance</h4>
                <p className="text-gray-600 text-sm">
                  All our operations are conducted in full compliance with Indian laws and regulations
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 text-green-600 p-3 rounded-full w-fit mx-auto mb-4">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Quality Assurance</h4>
                <p className="text-gray-600 text-sm">
                  Our certifications ensure we maintain the highest standards of service quality
                </p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 text-purple-600 p-3 rounded-full w-fit mx-auto mb-4">
                  <Award className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Customer Trust</h4>
                <p className="text-gray-600 text-sm">
                  Official certifications provide peace of mind and build customer confidence
                </p>
              </div>
            </div>
          </div>

          {/* Contact for Verification */}
          <div className="mt-12 text-center bg-gray-100 rounded-lg p-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Need to Verify Our Credentials?</h4>
            <p className="text-gray-600 mb-6">
              You can verify our certifications and licenses through the respective government portals or contact us
              directly for any documentation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" onClick={() => window.open("tel:+918789115227", "_self")}>
                Call for Verification
              </Button>
              <Button
                onClick={() =>
                  window.open(
                    "https://wa.me/918789115227?text=Hi! I would like to verify your certifications.",
                    "_blank",
                  )
                }
              >
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
