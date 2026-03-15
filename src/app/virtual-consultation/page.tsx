"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { ConsultationForm } from "@/components/sections/consultation-form";
import { Globe, ShieldCheck, Video, Zap } from "lucide-react";
import { clinicInfo } from "@/lib/site-data";

export default function VirtualConsultationPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-20 bg-gradient-to-br from-[#F5F0EB] to-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-6">
                Online Consultations
              </span>
              <h1 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-8">
                Consult With Skin Solutions <br />
                <span className="text-gradient">From Anywhere</span>
              </h1>
              <p className="text-lg text-[#6B6B6B] leading-relaxed mb-8">
                If you cannot visit {clinicInfo.address} right away, start with an online consultation to discuss your skin, hair, laser, or stretch mark concerns.
              </p>

              <div className="space-y-4">
                {[
                  { icon: <Video className="w-5 h-5" />, text: "Video-based first assessment" },
                  { icon: <ShieldCheck className="w-5 h-5" />, text: "Private consultation conversation" },
                  { icon: <Zap className="w-5 h-5" />, text: "Recommended next-step service plan" },
                  { icon: <Globe className="w-5 h-5" />, text: "Easy follow-up before clinic visit" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[#4A4A4A]">
                    <div className="text-[#C9A86C]">{item.icon}</div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ConsultationForm
                heading="Book Your Video Consultation"
                subheading="Tell us your concern and we will help arrange an online consultation with the clinic."
                submitLabel="Schedule Online Consultation"
                compact
              />
            </motion.div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
