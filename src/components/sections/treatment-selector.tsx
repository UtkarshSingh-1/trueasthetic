"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Check,
  Sparkles,
  Waves,
  Droplets,
  Heart,
  WandSparkles,
  Sun,
  Flower2,
  type LucideIcon,
} from "lucide-react";
import { LuxuryButton } from "@/components/ui/luxury-button";

interface Concern {
  id: string;
  label: string;
  icon: LucideIcon;
  treatments: string[];
  description: string;
}

const concerns: Concern[] = [
  {
    id: "wrinkles",
    label: "Wrinkles",
    icon: Waves,
    treatments: ["Botox", "Dermal Fillers", "Skin Rejuvenation"],
    description: "Smooth fine lines and wrinkles while maintaining natural facial expressions.",
  },
  {
    id: "volume",
    label: "Volume Loss",
    icon: Droplets,
    treatments: ["Dermal Fillers", "Facial Contouring", "PRP Therapy"],
    description: "Restore youthful volume to cheeks, temples, and other areas of the face.",
  },
  {
    id: "lips",
    label: "Lips",
    icon: Heart,
    treatments: ["Lip Enhancement", "Dermal Fillers", "PRP Therapy"],
    description: "Achieve naturally fuller, hydrated lips with perfect proportions.",
  },
  {
    id: "acne",
    label: "Acne Scars",
    icon: WandSparkles,
    treatments: ["Skin Rejuvenation", "PRP Therapy", "Microneedling"],
    description: "Reduce the appearance of acne scarring and improve skin texture.",
  },
  {
    id: "pigmentation",
    label: "Pigmentation",
    icon: Sun,
    treatments: ["Skin Rejuvenation", "Chemical Peels", "Laser Therapy"],
    description: "Even out skin tone and reduce sun spots, age spots, and melasma.",
  },
  {
    id: "quality",
    label: "Skin Quality",
    icon: Flower2,
    treatments: ["PRP Therapy", "Skin Rejuvenation", "Medical Skincare"],
    description: "Improve overall skin texture, tone, and radiance for a healthy glow.",
  },
];

export function TreatmentSelector() {
  const [selectedConcern, setSelectedConcern] = useState<string | null>(null);

  const activeConcern = concerns.find((c) => c.id === selectedConcern);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F0EB]/30 via-transparent to-[#E8DDD4]/20" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
            Personalized Care
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            Choose Your Concern
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Select your primary concern to discover the treatments we recommend for your unique needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {concerns.map((concern, index) => (
            <motion.button
              key={concern.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedConcern(concern.id)}
              className={cn(
                "relative p-4 sm:p-6 rounded-2xl border-2 transition-all duration-300 text-center group min-h-[140px] flex flex-col items-center justify-center",
                selectedConcern === concern.id
                  ? "border-[#C9A86C] bg-[#C9A86C]/5 shadow-lg"
                  : "border-[#E8DDD4] bg-white hover:border-[#C9A86C]/50 hover:shadow-md"
              )}
            >
              <span className="mb-3 block">
                <concern.icon className="w-8 h-8 text-[#C9A86C]" />
              </span>
              <span
                className={cn(
                  "font-medium transition-colors text-sm sm:text-base leading-tight text-center break-words",
                  selectedConcern === concern.id ? "text-[#C9A86C]" : "text-[#2C2C2C]"
                )}
              >
                {concern.label}
              </span>

              {selectedConcern === concern.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#C9A86C] flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeConcern && (
            <motion.div
              key={activeConcern.id}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="bg-gradient-to-br from-[#F5F0EB] to-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg border border-[#E8DDD4]">
                <div className="flex flex-col lg:flex-row items-start gap-8">
                  <div className="lg:w-1/2">
                    <div className="flex items-center gap-3 mb-4">
                      <activeConcern.icon className="w-9 h-9 text-[#C9A86C]" />
                      <h3 className="text-2xl font-serif text-[#2C2C2C]">{activeConcern.label}</h3>
                    </div>
                    <p className="text-[#6B6B6B] text-base sm:text-lg leading-relaxed mb-6">
                      {activeConcern.description}
                    </p>

                    <div className="flex items-center gap-2 text-[#C9A86C] font-medium">
                      <Sparkles className="w-5 h-5" />
                      <span>Recommended Treatments</span>
                    </div>
                  </div>

                  <div className="lg:w-1/2 w-full">
                    <div className="space-y-4">
                      {activeConcern.treatments.map((treatment, index) => (
                        <motion.div
                          key={treatment}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-[#C9A86C]/10 flex items-center justify-center shrink-0">
                              <span className="text-[#C9A86C] font-medium">{index + 1}</span>
                            </div>
                            <span className="font-medium text-[#2C2C2C] group-hover:text-[#C9A86C] transition-colors break-words">
                              {treatment}
                            </span>
                          </div>
                          <ArrowRight className="w-5 h-5 text-[#C9A86C] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      className="mt-6"
                    >
                      <LuxuryButton variant="primary" className="w-full justify-center">
                        Book Consultation
                        <ArrowRight className="w-5 h-5" />
                      </LuxuryButton>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!selectedConcern && (
            <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F0EB] text-[#6B6B6B] text-sm sm:text-base">
                <span className="animate-pulse w-2 h-2 rounded-full bg-[#C9A86C]" />
                <span>Select a concern above to see recommended treatments</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
