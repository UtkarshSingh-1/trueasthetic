"use client";

import { memo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { services, type Service } from "@/lib/site-data";

const cardColors = ["#C9A86C", "#E8DDD4", "#D4BC8E", "#F5F0EB", "#A8894F", "#C9A86C"];

const ServiceCard = memo(({ service, index }: { service: Service; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const color = cardColors[index % cardColors.length];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group cursor-pointer"
    >
      <motion.article
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-3xl bg-white p-6 sm:p-8 shadow-card hover:shadow-luxury transition-shadow duration-500 flex h-full flex-col overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${color}20 0%, transparent 70%)`,
          }}
        />

        <div className="absolute top-6 right-6 w-16 h-16 rounded-full opacity-10" style={{ backgroundColor: color }} />

        <motion.div
          style={{ transform: "translateZ(50px)" }}
          className="relative w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        >
          <div className="absolute inset-0 rounded-2xl opacity-20" style={{ backgroundColor: color }} />
          <div style={{ color }}>
            <service.icon className="w-8 h-8" />
          </div>
        </motion.div>

        <div style={{ transform: "translateZ(30px)" }} className="relative flex h-full flex-col">
          <h2 className="text-2xl font-serif text-[#2C2C2C] mb-3">{service.name}</h2>
          <p className="text-[#6B6B6B] leading-relaxed mb-6">{service.description}</p>

          <div className="space-y-3 mb-8">
            {service.benefits.slice(0, 3).map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 text-sm text-[#4A4A4A]">
                <CheckCircle2 className="w-4 h-4 text-[#C9A86C] mt-0.5 shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto flex flex-col sm:flex-row gap-3">
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C9A86C] text-white font-medium hover:bg-[#A8894F] transition-colors"
            >
              View Page
              <motion.span animate={{ x: isHovered ? 4 : 0 }} transition={{ duration: 0.2 }}>
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
            <Link
              href={`/book?service=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-[#C9A86C] text-[#C9A86C] font-medium hover:bg-[#C9A86C] hover:text-white transition-colors"
            >
              Book
            </Link>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
});

ServiceCard.displayName = "ServiceCard";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-16 bg-[#F5F0EB]/30 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-6">
              Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] mb-8">
              Skin, Hair, and Laser <span className="text-gradient">Service Pages</span>
            </h1>
            <p className="text-lg text-[#6B6B6B] leading-relaxed">
              Browse each Skin Solutions service, understand the process, and book the right consultation directly from the page.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
