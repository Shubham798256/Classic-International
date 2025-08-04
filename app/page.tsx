import HeroSlider from "@/components/HeroSlider"
import ServiceCards from "@/components/ServiceCards"
import FloatingButtons from "@/components/FloatingButtons"
import WhyChooseUs from "@/components/WhyChooseUs"
import Testimonials from "@/components/Testimonials"
import CompanyStats from "@/components/CompanyStats"
import CallToAction from "@/components/CallToAction"
import GalleryPreview from "@/components/GalleryPreview"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSlider />
      <CompanyStats />
      <ServiceCards />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <CallToAction />
      <FloatingButtons />
    </main>
  )
}
