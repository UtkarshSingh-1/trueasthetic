"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { LuxuryButton } from "@/components/ui/luxury-button";
import { services } from "@/lib/site-data";

const goals = [
  {
    id: "glow",
    label: "Glow & Hydration",
    description: "For dull or dehydrated skin that needs brightness and a fresh finish.",
    serviceSlugs: ["hydrafacial", "chemical-peel", "skin-consultation"],
  },
  {
    id: "marks",
    label: "Stretch Marks",
    description: "For visible texture concerns on the body that need progressive treatment planning.",
    serviceSlugs: ["stretch-mark-treatment", "skin-consultation"],
  },
  {
    id: "hair",
    label: "Hair Reduction",
    description: "For unwanted hair and long-term laser maintenance support.",
    serviceSlugs: ["laser-hair-reduction", "skin-consultation"],
  },
  {
    id: "ageing",
    label: "Ageing Support",
    description: "For fine lines, skin texture change, and long-term skin quality care.",
    serviceSlugs: ["anti-ageing-treatment", "hydrafacial", "skin-consultation"],
  },
];

export function TreatmentSelector() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const activeGoal = goals.find((goal) => goal.id === selectedGoal);
  const recommendedServices = services.filter((service) =>
    activeGoal?.serviceSlugs.includes(service.slug)
  );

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
            Choose Your Main Concern
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Start with what matters most to you and we will guide you to the most relevant service page.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {goals.map((goal, index) => (
            <motion.button
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedGoal(goal.id)}
              className={cn(
                "relative p-5 sm:p-6 rounded-2xl border-2 transition-all duration-300 text-left min-h-[180px]",
                selectedGoal === goal.id
                  ? "border-[#C9A86C] bg-[#C9A86C]/5 shadow-lg"
                  : "border-[#E8DDD4] bg-white hover:border-[#C9A86C]/50 hover:shadow-md"
              )}
            >
              <Sparkles className="w-8 h-8 text-[#C9A86C] mb-4" />
              <h3 className="font-serif text-xl text-[#2C2C2C] mb-3">{goal.label}</h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">{goal.description}</p>

              {selectedGoal === goal.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#C9A86C] flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-white" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeGoal ? (
            <motion.div
              key={activeGoal.id}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="bg-gradient-to-br from-[#F5F0EB] to-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg border border-[#E8DDD4]">
                <div className="flex flex-col lg:flex-row items-start gap-8">
                  <div className="lg:w-1/2">
                    <h3 className="text-2xl font-serif text-[#2C2C2C] mb-4">{activeGoal.label}</h3>
                    <p className="text-[#6B6B6B] text-base sm:text-lg leading-relaxed mb-6">
                      {activeGoal.description}
                    </p>
                    <div className="flex items-center gap-2 text-[#C9A86C] font-medium">
                      <Sparkles className="w-5 h-5" />
                      <span>Recommended next steps</span>
                    </div>
                  </div>

                  <div className="lg:w-1/2 w-full">
                    <div className="space-y-4">
                      {recommendedServices.map((service, index) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow group gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-[#C9A86C]/10 flex items-center justify-center shrink-0">
                              <span className="text-[#C9A86C] font-medium">{index + 1}</span>
                            </div>
                            <div className="min-w-0">
                              <span className="font-medium text-[#2C2C2C] group-hover:text-[#C9A86C] transition-colors block">
                                {service.name}
                              </span>
                              <span className="text-sm text-[#6B6B6B] block truncate">{service.summary}</span>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-[#C9A86C] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </Link>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                      className="mt-6"
                    >
                      <Link href="/book">
                        <LuxuryButton variant="primary" className="w-full justify-center">
                          Book Consultation
                          <ArrowRight className="w-5 h-5" />
                        </LuxuryButton>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F0EB] text-[#6B6B6B] text-sm sm:text-base">
                <span className="animate-pulse w-2 h-2 rounded-full bg-[#C9A86C]" />
                <span>Select a concern above to see recommended service pages</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
