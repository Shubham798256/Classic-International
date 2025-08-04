import { Star, Quote, User } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    service: "Malaysia Tour Package",
    rating: 5,
    date: "December 2023",
    review:
      "Amazing experience with Classic International! The Malaysia tour was perfectly organized. Everything from accommodation to sightseeing was top-notch. Highly recommended for anyone planning a Malaysia trip.",
    package: "Majestic Malaysia",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    service: "Packers & Movers",
    rating: 5,
    date: "November 2023",
    review:
      "Excellent moving service from Ranchi to Delhi. The team was professional, punctual, and handled all our belongings with care. No damage at all! Their 24x7 service is really helpful.",
    package: "Household Shifting",
  },
  {
    id: 3,
    name: "Anita Gupta",
    service: "Malaysia Tour Package",
    rating: 4,
    date: "October 2023",
    review:
      "Great value for money! The Essential Malaysia package was perfect for our budget. The tour guide was knowledgeable and the hotels were comfortable. Will definitely book again.",
    package: "Essential Malaysia",
  },
  {
    id: 4,
    name: "Suresh Pandey",
    service: "Packers & Movers",
    rating: 5,
    date: "September 2023",
    review:
      "Professional office relocation service. They completed our office move in just 2 days without any disruption to our business. Highly efficient team and reasonable pricing.",
    package: "Office Relocation",
  },
  {
    id: 5,
    name: "Meera Singh",
    service: "Malaysia Tour Package",
    rating: 5,
    date: "August 2023",
    review:
      "Best of Malaysia package exceeded our expectations! Langkawi was beautiful and the cultural experiences in KL were amazing. Thank you Classic International for a memorable trip.",
    package: "Best of Malaysia",
  },
  {
    id: 6,
    name: "Amit Verma",
    service: "Packers & Movers",
    rating: 4,
    date: "July 2023",
    review:
      "Good service for household shifting from Ranchi to Mumbai. The team was careful with fragile items and delivery was on time. Competitive pricing compared to other companies.",
    package: "Household Shifting",
  },
]

const overallStats = {
  averageRating: 4.8,
  totalReviews: 150,
  fiveStars: 85,
  fourStars: 12,
  threeStars: 2,
  twoStars: 1,
  oneStars: 0,
}

export default function Reviews() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  const getPercentage = (count: number) => {
    return Math.round((count / overallStats.totalReviews) * 100)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-yellow-500 to-orange-600">
        <div className="absolute inset-0 bg-black bg-opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Customer Reviews</h1>
            <p className="text-xl md:text-2xl">See what our customers say about our services</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overall Rating */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-2 mb-4">
                  <span className="text-5xl font-bold text-gray-900">{overallStats.averageRating}</span>
                  <div>
                    <div className="flex space-x-1">{renderStars(5)}</div>
                    <p className="text-gray-600 mt-1">Based on {overallStats.totalReviews} reviews</p>
                  </div>
                </div>
                <p className="text-lg text-gray-600">
                  Excellent rating from our satisfied customers across tour & tourism and moving services
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { stars: 5, count: overallStats.fiveStars },
                  { stars: 4, count: overallStats.fourStars },
                  { stars: 3, count: overallStats.threeStars },
                  { stars: 2, count: overallStats.twoStars },
                  { stars: 1, count: overallStats.oneStars },
                ].map((item) => (
                  <div key={item.stars} className="flex items-center space-x-3">
                    <span className="text-sm font-medium w-8">{item.stars} ★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: `${getPercentage(item.count)}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">{getPercentage(item.count)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Individual Reviews */}
          <div className="grid lg:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <Card key={review.id} className="hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{review.name}</CardTitle>
                        <CardDescription>{review.date}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline">{review.service}</Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">{renderStars(review.rating)}</div>
                    <span className="text-sm text-gray-600">({review.rating}/5)</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <Quote className="absolute top-0 left-0 h-6 w-6 text-gray-300 -mt-2 -ml-1" />
                    <p className="text-gray-700 pl-6 italic">{review.review}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <Badge variant="secondary">{review.package}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-12">
            <h3 className="text-3xl font-bold mb-4">Ready to Experience Our Services?</h3>
            <p className="text-xl mb-6">Join hundreds of satisfied customers who trust Classic International</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/918789115227?text=Hi! I would like to know more about your services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Book Your Service
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
