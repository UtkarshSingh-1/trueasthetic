"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { clinicInfo } from "@/lib/site-data";

const HeroScene = dynamic(() => import("./hero-scene").then((mod) => mod.HeroScene), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-[#F5F0EB]/80" />,
});

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-[#F5F0EB]/80 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-[#E8DDD4]">
            <Sparkles className="w-4 h-4 text-[#C9A86C]" />
            <span className="text-sm font-medium text-[#4A4A4A]">{clinicInfo.fullName}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-[#2C2C2C] tracking-tight"
          >
            Skin.{" "}
            <span className="text-gradient">Hair.</span>
            <br />
            Laser.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-[#4A4A4A] leading-relaxed"
          >
            {clinicInfo.heroTagline} Book trusted care for facials, stretch marks,
            laser hair reduction, and personalized skin planning in {clinicInfo.address}.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link href="/book" className="w-full sm:w-auto">
              <LuxuryButton variant="primary" size="lg" glow className="w-full">
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </LuxuryButton>
            </Link>
            <Link href="/services" className="w-full sm:w-auto">
              <LuxuryButton variant="outline" size="lg" className="w-full">
                Explore Services
              </LuxuryButton>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-[#6B6B6B]"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>{clinicInfo.rating} Stars</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>{clinicInfo.ratingCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#C9A86C]" />
              <span>{clinicInfo.yearsInHealthcare}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
