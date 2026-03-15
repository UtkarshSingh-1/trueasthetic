"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Quote, Star } from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { clinicInfo } from "@/lib/site-data";

interface Testimonial {
  id: string;
  name: string;
  age: string;
  treatment: string;
  rating: number;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Neha S.",
    age: "29",
    treatment: "Hydrafacial",
    rating: 5,
    quote:
      "The team explained everything clearly and my skin looked fresh right after the session. The clinic felt very clean and comfortable.",
  },
  {
    id: "2",
    name: "Ritika P.",
    age: "33",
    treatment: "Chemical Peel",
    rating: 5,
    quote:
      "I came in for pigmentation concerns and got practical advice instead of confusion. The consultation made it easy to choose the right treatment.",
  },
  {
    id: "3",
    name: "Aman V.",
    age: "31",
    treatment: "Laser Hair Reduction",
    rating: 5,
    quote:
      "Booking was smooth, the staff was polite, and the session was handled professionally. I appreciated how clearly the process was explained.",
  },
  {
    id: "4",
    name: "Pooja K.",
    age: "36",
    treatment: "Stretch Mark Treatment",
    rating: 5,
    quote:
      "I liked that they set realistic expectations and gave me a treatment plan instead of promising instant results.",
  },
  {
    id: "5",
    name: "Simran A.",
    age: "27",
    treatment: "Skin Consultation",
    rating: 5,
    quote:
      `${clinicInfo.name} was easy to reach, and the WhatsApp follow-up made the whole experience feel very supportive.`,
  },
];

function TestimonialCard({
  testimonial,
  isActive,
  compact = false,
}: {
  testimonial: Testimonial;
  isActive: boolean;
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: isActive ? 1 : 0.7, scale: isActive ? 1 : 0.96 }}
      transition={{ duration: 0.4 }}
      className={`bg-white rounded-3xl p-6 sm:p-8 shadow-card hover:shadow-luxury transition-all duration-500 h-full ${
        isActive ? "ring-2 ring-[#C9A86C]/20" : ""
      }`}
    >
      <div className="mb-6">
        <Quote className="w-9 h-9 text-[#C9A86C]/30" />
      </div>

      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#C9A86C] text-[#C9A86C]" />
        ))}
      </div>

      <p className={`text-[#2C2C2C] leading-relaxed mb-6 ${compact ? "text-base" : "text-lg"}`}>
        "{testimonial.quote}"
      </p>

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#F5F0EB] to-[#E8DDD4] flex items-center justify-center">
          <span className="text-[#C9A86C] font-serif text-lg">{testimonial.name.charAt(0)}</span>
        </div>
        <div>
          <p className="font-medium text-[#2C2C2C]">{testimonial.name}</p>
          <p className="text-sm text-[#6B6B6B]">Age {testimonial.age} - {testimonial.treatment}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleDesktop = useMemo(
    () => [0, 1, 2].map((offset) => testimonials[(activeIndex + offset) % testimonials.length]),
    [activeIndex]
  );

  return (
    <section className="py-24 bg-[#F5F0EB] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#C9A86C]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
            Patient Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">Real Experiences</h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Discover why clients trust {clinicInfo.name} for consultation-led skin, hair, and laser care.
          </p>
        </motion.div>

        <div className="relative">
          <div className="lg:hidden -mx-4 sm:-mx-6 px-4 sm:px-6 overflow-x-auto snap-x snap-mandatory scrollbar-none">
            <div className="flex gap-4 sm:gap-6 pb-2">
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[55%]">
                  <TestimonialCard testimonial={testimonial} isActive={index === activeIndex} compact />
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:grid lg:grid-cols-3 gap-6">
            {visibleDesktop.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} isActive={index === 0} />
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={() => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#C9A86C] hover:text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex ? "w-8 bg-[#C9A86C]" : "w-2 bg-[#C9A86C]/30 hover:bg-[#C9A86C]/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setActiveIndex((prev) => (prev + 1) % testimonials.length)}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#C9A86C] hover:text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 sm:mt-20"
        >
          <div className="relative aspect-video max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-luxury bg-gradient-to-br from-[#E8DDD4] to-[#F5F0EB]">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C9A86C] flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow mb-4"
              >
                <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white ml-1" />
              </motion.button>
              <p className="text-[#4A4A4A] font-medium">Watch Patient Stories</p>
              <p className="text-[#6B6B6B] text-sm mt-1">Real feedback from clinic visitors</p>
            </div>

            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-xs font-medium text-[#4A4A4A]">
              Video Testimonial
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <LuxuryButton variant="outline" size="lg">
            Read More Reviews
          </LuxuryButton>
        </motion.div>
      </div>
    </section>
  );
}
