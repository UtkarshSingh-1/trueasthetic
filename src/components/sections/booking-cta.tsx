"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, MessageCircle, Phone, Video } from "lucide-react";
import Link from "next/link";
import { clinicInfo } from "@/lib/site-data";

export function BookingCTA() {
  return (
    <section className="pt-24 bg-gradient-to-br from-[#2C2C2C] via-[#3D3D3D] to-[#2C2C2C] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#C9A86C]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#C9A86C]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[800px] h-[520px] sm:h-[800px] bg-[#C9A86C]/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A86C]/20 backdrop-blur-sm border border-[#C9A86C]/30 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#C9A86C] animate-pulse" />
            <span className="text-[#C9A86C] text-sm font-medium">{clinicInfo.hours}</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6">
            Book Your <span className="text-[#C9A86C]">Consultation</span>
          </h2>

          <p className="max-w-2xl mx-auto text-white/70 text-base sm:text-lg md:text-xl leading-relaxed mb-12">
            Connect with {clinicInfo.name} for personalized skin, hair, laser, and facial care in {clinicInfo.address}.
          </p>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <Link href="/book" className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-[#C9A86C] text-white rounded-full font-medium hover:bg-[#A8894F] transition-all duration-300 shadow-lg hover:shadow-xl glow-gold-sm">
                <Calendar className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <Link href={clinicInfo.telHref} className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Phone className="w-5 h-5" />
                Show Number
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <Link href={clinicInfo.whatsappHref} className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 border border-white/20">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <Link href="/virtual-consultation" className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Video className="w-5 h-5" />
                Online Consultation
              </Link>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-white/50 text-sm pb-12 sm:pb-14">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>{clinicInfo.rating} star rated</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>{clinicInfo.ratingCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>{clinicInfo.trustNote}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 text-center lg:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C9A86C] flex items-center justify-center shrink-0">
                <span className="text-white font-serif text-lg">S</span>
              </div>
              <Link href="/" className="text-white font-serif text-lg sm:text-xl">{clinicInfo.name}</Link>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/60 text-sm">
              <Link href="/privacy" className="hover:text-[#C9A86C] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#C9A86C] transition-colors">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-[#C9A86C] transition-colors">
                Contact
              </Link>
            </div>

            <p className="text-white/40 text-sm">© 2026 {clinicInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </section>
  );
}
