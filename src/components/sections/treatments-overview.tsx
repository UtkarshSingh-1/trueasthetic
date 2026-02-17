"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { LuxuryButton } from "@/components/ui/luxury-button";
import {
  Sparkles,
  Droplets,
  Heart,
  Sun,
  RefreshCw,
  ScanFace,
  ArrowRight,
} from "lucide-react";

interface Treatment {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const treatments: Treatment[] = [
  {
    id: "botox",
    title: "Botox",
    description: "Smooth wrinkles and fine lines while maintaining natural expressions. Our expert injectors deliver subtle, refreshed results.",
    icon: <Sparkles className="w-8 h-8" />,
    color: "#C9A86C",
  },
  {
    id: "fillers",
    title: "Dermal Fillers",
    description: "Restore lost volume and enhance facial contours with premium hyaluronic acid fillers for natural-looking rejuvenation.",
    icon: <Droplets className="w-8 h-8" />,
    color: "#E8DDD4",
  },
  {
    id: "lips",
    title: "Lip Enhancement",
    description: "Achieve perfectly proportioned, hydrated lips with our signature lip enhancement techniques. Natural, never overdone.",
    icon: <Heart className="w-8 h-8" />,
    color: "#D4BC8E",
  },
  {
    id: "skin",
    title: "Skin Rejuvenation",
    description: "Revitalize your complexion with advanced skin treatments including microneedling, peels, and laser therapy.",
    icon: <Sun className="w-8 h-8" />,
    color: "#F5F0EB",
  },
  {
    id: "prp",
    title: "PRP Therapy",
    description: "Harness your body's natural healing power with platelet-rich plasma treatments for skin renewal and hair restoration.",
    icon: <RefreshCw className="w-8 h-8" />,
    color: "#A8894F",
  },
  {
    id: "contouring",
    title: "Facial Contouring",
    description: "Sculpt and define your features with non-surgical contouring treatments that enhance your natural bone structure.",
    icon: <ScanFace className="w-8 h-8" />,
    color: "#C9A86C",
  },
];

function TreatmentCard({ treatment, index }: { treatment: Treatment; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group cursor-pointer"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative bg-white rounded-3xl p-8 shadow-card hover:shadow-luxury transition-shadow duration-500"
      >
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${treatment.color}20 0%, transparent 70%)`,
          }}
        />

        {/* Icon */}
        <motion.div
          style={{ transform: "translateZ(50px)" }}
          className="relative w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        >
          <div
            className="absolute inset-0 rounded-2xl opacity-20"
            style={{ backgroundColor: treatment.color }}
          />
          <div style={{ color: treatment.color }}>{treatment.icon}</div>
        </motion.div>

        {/* Content */}
        <div style={{ transform: "translateZ(30px)" }} className="relative">
          <h3 className="text-2xl font-serif text-[#2C2C2C] mb-3">
            {treatment.title}
          </h3>
          <p className="text-[#6B6B6B] leading-relaxed mb-6">
            {treatment.description}
          </p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0.7, y: isHovered ? 0 : 5 }}
            className="flex items-center gap-2 text-[#C9A86C] font-medium"
          >
            <span>Learn More</span>
            <motion.span
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.span>
          </motion.div>
        </div>

        {/* Corner accent */}
        <div
          className="absolute top-6 right-6 w-12 h-12 rounded-full opacity-10"
          style={{ backgroundColor: treatment.color }}
        />
      </motion.div>
    </motion.div>
  );
}

export function TreatmentsOverview() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#F5F0EB]/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E8DDD4]/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            Signature Treatments
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Each treatment is tailored to enhance your natural beauty. 
            We believe in subtle refinement, not transformation.
          </p>
        </motion.div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <TreatmentCard key={treatment.id} treatment={treatment} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-[#6B6B6B] mb-6">
            Not sure which treatment is right for you?
          </p>
          <LuxuryButton variant="primary" size="lg">
            Book a Free Consultation
            <ArrowRight className="w-5 h-5" />
          </LuxuryButton>
        </motion.div>
      </div>
    </section>
  );
}
