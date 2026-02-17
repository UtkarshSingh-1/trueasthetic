"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, GraduationCap, Heart, Shield } from "lucide-react";

const credentials = [
  {
    icon: <GraduationCap className="w-5 h-5" />,
    title: "MBBS, BSc (Hons)",
    description: "Medical degree from Imperial College London",
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: "MRCGP",
    description: "Member of Royal College of General Practitioners",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Level 7 Certified",
    description: "Advanced aesthetic medicine qualification",
  },
  {
    icon: <Heart className="w-5 h-5" />,
    title: "15+ Years",
    description: "Experience in aesthetic medicine",
  },
];

const philosophyPoints = [
  "Patient-first approach with thorough consultations",
  "Natural-looking results that enhance, not change",
  "Medical-grade standards in a luxury setting",
  "Continuous education on latest techniques",
];

export function FounderSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#F5F0EB] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-[#C9A86C]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#E8DDD4]/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury">
              <Image
                src="/images/founder-portrait.png"
                alt="Dr. Sarah Mitchell - Medical Director"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-luxury max-w-xs"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-[#C9A86C]" />
                <span className="text-sm font-medium text-[#4A4A4A]">Medical Director</span>
              </div>
              <h4 className="text-xl font-serif text-[#2C2C2C]">Dr. Sarah Mitchell</h4>
              <p className="text-[#6B6B6B] text-sm mt-1">Founder & Lead Practitioner</p>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#C9A86C] rounded-3xl opacity-30" />
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
              Meet the Expert
            </span>

            <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-6">
              Founded on
              <br />
              <span className="text-gradient">Medical Excellence</span>
            </h2>

            <p className="text-lg text-[#6B6B6B] leading-relaxed mb-8">
              With over 15 years of experience in aesthetic medicine, Dr. Sarah Mitchell 
              founded TRUE Aesthetic with a singular vision: to provide exceptional, 
              natural-looking results in a setting that feels as refined as the outcomes.
            </p>

            {/* Philosophy */}
            <div className="mb-10">
              <h3 className="text-xl font-serif text-[#2C2C2C] mb-4">Our Philosophy</h3>
              <ul className="space-y-3">
                {philosophyPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A86C] mt-2.5 flex-shrink-0" />
                    <span className="text-[#4A4A4A]">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Credentials Grid */}
            <div className="grid grid-cols-2 gap-4">
              {credentials.map((credential, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-card hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-[#C9A86C]">{credential.icon}</div>
                    <span className="font-medium text-[#2C2C2C] text-sm">
                      {credential.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B6B6B]">{credential.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
