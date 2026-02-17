"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation } from "@/components/sections/navigation";
import { HeroSection } from "@/components/sections/hero-section";
import { BeforeAfterGallery } from "@/components/sections/before-after-gallery";
import { TreatmentsOverview } from "@/components/sections/treatments-overview";
import { FounderSection } from "@/components/sections/founder-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TreatmentSelector } from "@/components/sections/treatment-selector";
import { ClinicExperience } from "@/components/sections/clinic-experience";
import { EducationSection } from "@/components/sections/education-section";
import { MembershipSection } from "@/components/sections/membership-section";
import { BookingCTA } from "@/components/sections/booking-cta";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  useEffect(() => {
    // Initialize GSAP scroll animations
    const initScrollAnimations = () => {
      // Fade in up animations for sections
      gsap.utils.toArray<HTMLElement>(".fade-in-section").forEach((section) => {
        gsap.fromTo(
          section,
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Parallax effects for decorative elements
      gsap.utils.toArray<HTMLElement>(".parallax-element").forEach((element) => {
        gsap.to(element, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      // Scale animations
      gsap.utils.toArray<HTMLElement>(".scale-on-scroll").forEach((element) => {
        gsap.fromTo(
          element,
          {
            scale: 0.9,
            opacity: 0.8,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      initScrollAnimations();
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="overflow-x-hidden">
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

      {/* Membership Section */}
      <div id="membership" className="fade-in-section">
        <MembershipSection />
      </div>

      {/* Booking CTA Footer */}
      <BookingCTA />
    </main>
  );
}
