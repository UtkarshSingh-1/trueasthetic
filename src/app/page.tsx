import { Navigation } from "@/components/sections/navigation";
import { HeroSection } from "@/components/sections/hero-section";
import { BeforeAfterGallery } from "@/components/sections/before-after-gallery";
import { TreatmentsOverview } from "@/components/sections/treatments-overview";
import { FounderSection } from "@/components/sections/founder-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TreatmentSelector } from "@/components/sections/treatment-selector";
import { ClinicExperience } from "@/components/sections/clinic-experience";
import { EducationSection } from "@/components/sections/education-section";
import { BookingCTA } from "@/components/sections/booking-cta";
import { ScrollAnimations } from "@/components/animations/scroll-animations";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <ScrollAnimations />
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* Before & After Gallery */}
      <div id="results" className="fade-in-section">
        <BeforeAfterGallery />
      </div>

      {/* Treatments Overview */}
      <div id="treatments" className="fade-in-section">
        <TreatmentsOverview />
      </div>

      {/* Founder & Medical Expertise */}
      <div id="about" className="fade-in-section">
        <FounderSection />
      </div>

      {/* Patient Testimonials */}
      <div className="fade-in-section">
        <TestimonialsSection />
      </div>

      {/* Treatment Selector */}
      <div className="fade-in-section">
        <TreatmentSelector />
      </div>

      {/* Clinic Experience */}
      <div className="fade-in-section">
        <ClinicExperience />
      </div>

      {/* Education Section */}
      <div id="education" className="fade-in-section">
        <EducationSection />
      </div>

      {/* Booking CTA Footer */}
      <BookingCTA />
    </main>
  );
}
