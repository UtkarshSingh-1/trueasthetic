"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Phone, Video } from "lucide-react";

export function BookingCTA() {
  return (
    <section className="pt-24 bg-gradient-to-br from-[#2C2C2C] via-[#3D3D3D] to-[#2C2C2C] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#C9A86C]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#C9A86C]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[800px] h-[520px] sm:h-[800px] bg-[#C9A86C]/5 rounded-full blur-3xl" />

      <div className="absolute top-20 left-8 sm:left-20 w-16 sm:w-20 h-16 sm:h-20 border border-[#C9A86C]/20 rounded-full animate-float" />
      <div className="absolute bottom-24 right-8 sm:right-20 w-24 sm:w-32 h-24 sm:h-32 border border-[#C9A86C]/20 rounded-full animate-float-delayed" />
      <div className="absolute top-1/3 right-1/4 w-12 sm:w-16 h-12 sm:h-16 bg-[#C9A86C]/10 rounded-full animate-pulse-soft" />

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
            <span className="text-[#C9A86C] text-sm font-medium">Limited Consultations Available</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6">
            Begin Your <span className="text-[#C9A86C]">Transformation</span>
          </h2>

          <p className="max-w-2xl mx-auto text-white/70 text-base sm:text-lg md:text-xl leading-relaxed mb-12">
            Take the first step towards refined, natural beauty. Book your consultation with our expert medical
            team today.
          </p>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <button className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-[#C9A86C] text-white rounded-full font-medium hover:bg-[#A8894F] transition-all duration-300 shadow-lg hover:shadow-xl glow-gold-sm">
                <Calendar className="w-5 h-5" />
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <button className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Phone className="w-5 h-5" />
                Call Clinic
              </button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
              <button className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 border border-white/20">
                <Video className="w-5 h-5" />
                Virtual Consultation
              </button>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-white/50 text-sm pb-12 sm:pb-14">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>Free 30-minute consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>No obligation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>Expert medical advice</span>
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 text-center lg:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C9A86C] flex items-center justify-center shrink-0">
                <span className="text-white font-serif text-lg">T</span>
              </div>
              <span className="text-white font-serif text-lg sm:text-xl">TRUE Aesthetic</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/60 text-sm">
              <a href="#" className="hover:text-[#C9A86C] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#C9A86C] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[#C9A86C] transition-colors">
                Contact
              </a>
            </div>

            <p className="text-white/40 text-sm">© 2024 TRUE Aesthetic. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </section>
  );
}
