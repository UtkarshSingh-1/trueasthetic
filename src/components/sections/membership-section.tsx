"use client";

import { motion } from "framer-motion";
import { Check, Crown, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { LuxuryButton } from "@/components/ui/luxury-button";

interface MembershipTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  icon: React.ReactNode;
}

const membershipTiers: MembershipTier[] = [
  {
    id: "essential",
    name: "Essential",
    price: "£99",
    period: "/month",
    description: "Perfect for maintaining your skin health with regular treatments.",
    icon: <Sparkles className="w-6 h-6" />,
    features: [
      "1 skin treatment per month",
      "10% off all injectables",
      "Priority booking",
      "Complimentary skin consultation",
      "Member-only events access",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    price: "£199",
    period: "/month",
    description: "Our most popular plan for comprehensive aesthetic care.",
    icon: <Star className="w-6 h-6" />,
    highlighted: true,
    features: [
      "2 treatments per month",
      "15% off all injectables",
      "Priority booking",
      "Quarterly aesthetic review",
      "Complimentary LED therapy",
      "Exclusive product discounts",
      "Annual skin analysis",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    price: "£349",
    period: "/month",
    description: "The ultimate VIP experience for discerning clients.",
    icon: <Crown className="w-6 h-6" />,
    features: [
      "Unlimited skin treatments",
      "20% off all injectables",
      "Same-day appointments",
      "Monthly aesthetic consultation",
      "VIP event invitations",
      "Complimentary treatments on birthdays",
      "Personalized treatment protocol",
      "Direct doctor access",
    ],
  },
];

export function MembershipSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#F5F0EB] to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-[#C9A86C]/5 rounded-full blur-3xl" />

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
            Membership
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            TRUE Skin Plans
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Join our exclusive membership for priority care, preferential pricing, 
            and a dedicated approach to your aesthetic journey.
          </p>
        </motion.div>

        {/* Membership Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {membershipTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative rounded-3xl overflow-hidden transition-all duration-500",
                tier.highlighted
                  ? "bg-gradient-to-b from-[#C9A86C] to-[#A8894F] text-white shadow-luxury scale-105 z-10"
                  : "bg-white shadow-card hover:shadow-luxury"
              )}
            >
              {/* Popular badge */}
              {tier.highlighted && (
                <div className="absolute top-0 left-0 right-0 bg-white text-[#C9A86C] text-xs font-bold py-2 text-center uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className={cn("p-8", tier.highlighted && "pt-12")}>
                {/* Icon */}
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mb-6",
                    tier.highlighted
                      ? "bg-white/20"
                      : "bg-[#C9A86C]/10"
                  )}
                >
                  <div className={tier.highlighted ? "text-white" : "text-[#C9A86C]"}>
                    {tier.icon}
                  </div>
                </div>

                {/* Tier name */}
                <h3 className="text-2xl font-serif mb-2">
                  {tier.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className={cn(
                    "text-sm",
                    tier.highlighted ? "text-white/70" : "text-[#6B6B6B]"
                  )}>
                    {tier.period}
                  </span>
                </div>

                {/* Description */}
                <p className={cn(
                  "text-sm mb-6",
                  tier.highlighted ? "text-white/80" : "text-[#6B6B6B]"
                )}>
                  {tier.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                          tier.highlighted ? "bg-white/20" : "bg-[#C9A86C]/10"
                        )}
                      >
                        <Check
                          className={cn(
                            "w-3 h-3",
                            tier.highlighted ? "text-white" : "text-[#C9A86C]"
                          )}
                        />
                      </div>
                      <span className={cn(
                        "text-sm",
                        tier.highlighted ? "text-white/90" : "text-[#4A4A4A]"
                      )}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={cn(
                    "w-full py-3.5 rounded-full font-medium transition-all duration-300",
                    tier.highlighted
                      ? "bg-white text-[#C9A86C] hover:bg-white/90"
                      : "bg-[#C9A86C] text-white hover:bg-[#A8894F]"
                  )}
                >
                  Join {tier.name}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-6 px-8 py-4 rounded-full bg-white shadow-lg">
            <span className="flex items-center gap-2 text-[#4A4A4A]">
              <Check className="w-4 h-4 text-[#C9A86C]" />
              No joining fee
            </span>
            <span className="w-px h-4 bg-[#E8DDD4]" />
            <span className="flex items-center gap-2 text-[#4A4A4A]">
              <Check className="w-4 h-4 text-[#C9A86C]" />
              Cancel anytime
            </span>
            <span className="w-px h-4 bg-[#E8DDD4]" />
            <span className="flex items-center gap-2 text-[#4A4A4A]">
              <Check className="w-4 h-4 text-[#C9A86C]" />
              Transferable treatments
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
