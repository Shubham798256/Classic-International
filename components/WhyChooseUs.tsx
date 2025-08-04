import { Shield, Award, Clock, Users, Globe, Headphones } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: <Shield className="h-8 w-8" />,
    title: "100% Safe & Secure",
    description:
      "Your belongings and travel experiences are our top priority. We ensure complete safety and security in all our services with comprehensive insurance coverage and verified partners.",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "Licensed & Certified",
    description:
      "Fully licensed tour operator and registered packers & movers with all necessary certifications from government authorities. Our credentials speak for our legitimacy and professionalism.",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: "24×7 Customer Support",
    description:
      "Round-the-clock customer service for all your queries and emergencies. Our dedicated support team is always available to assist you, ensuring peace of mind throughout your journey.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Expert Team",
    description:
      "Highly trained and experienced professionals handle your tours and relocations. Our team undergoes regular training to maintain the highest standards of service quality.",
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Pan-India Network",
    description:
      "Extensive network covering all major cities and destinations across India and internationally. We have established partnerships that ensure seamless service delivery anywhere.",
  },
  {
    icon: <Headphones className="h-8 w-8" />,
    title: "Personalized Service",
    description:
      "Customized solutions tailored to your specific needs and budget. We understand that every customer is unique and deserves personalized attention and care.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Choose Classic International?</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            With years of experience in the industry, we have built a reputation for excellence, reliability, and
            customer satisfaction. Here's what sets us apart from the competition and makes us the preferred choice for
            thousands of customers across India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-2xl transition-all duration-300 border-0 shadow-lg group"
            >
              <CardHeader className="pb-4">
                <div className="mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 p-4 rounded-full w-fit mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-20 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Commitment to Excellence</h3>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We don't just provide services; we create experiences and build lasting relationships with our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 text-green-600 p-3 rounded-full w-fit mx-auto mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Quality Assurance</h4>
              <p className="text-gray-600">
                Rigorous quality checks at every step ensure you receive nothing but the best service experience.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-full w-fit mx-auto mb-4">
                <Award className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Industry Recognition</h4>
              <p className="text-gray-600">
                Recognized by industry bodies and appreciated by customers for our outstanding service delivery.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 text-purple-600 p-3 rounded-full w-fit mx-auto mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Customer First</h4>
              <p className="text-gray-600">
                Every decision we make is centered around providing the best possible experience for our customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
