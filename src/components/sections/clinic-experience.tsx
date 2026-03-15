"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone, Shield, Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { clinicInfo } from "@/lib/site-data";

const features = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Clean and Hygienic",
    description: "Clients consistently highlight the clinic environment as clean, organized, and comfortable.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Consultation-Led Care",
    description: "Every service starts with understanding your concern before recommending a treatment plan.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Convenient Appointments",
    description: "Daily availability starting from 10:00 AM for easier clinic scheduling.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Skin - Hair - Laser Focus",
    description: "Services are tailored around facials, stretch marks, laser care, and long-term skin support.",
  },
];

const clinicImages = [
  {
    src: "/images/clinic-interior.png",
    alt: "Skin Solutions reception area",
    caption: "Welcoming reception",
  },
  {
    src: "/images/clinic-interior.png",
    alt: "Skin Solutions treatment room",
    caption: "Private treatment room",
  },
  {
    src: "/images/clinic-interior.png",
    alt: "Skin Solutions consultation room",
    caption: "Consultation area",
  },
];

export function ClinicExperience() {
  return (
    <section className="py-24 bg-[#F5F0EB] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C9A86C]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
            Our Clinic
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            Visit {clinicInfo.name}
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            A calm clinic experience in {clinicInfo.address} focused on trusted consultations, hygiene, and responsive care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {clinicImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card hover:shadow-luxury transition-shadow duration-500"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-medium text-lg">{image.caption}</p>
              </div>
              <div className="absolute inset-4 border border-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-[#C9A86C]/10 flex items-center justify-center text-[#C9A86C] mb-4">
                {feature.icon}
              </div>
              <h3 className="font-serif text-lg text-[#2C2C2C] mb-2">{feature.title}</h3>
              <p className="text-sm text-[#6B6B6B]">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-luxury"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2 aspect-video lg:aspect-auto lg:h-64 rounded-2xl bg-gradient-to-br from-[#E8DDD4] to-[#F5F0EB] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-[#C9A86C] mx-auto mb-2" />
                <p className="text-[#4A4A4A]">{clinicInfo.address}</p>
              </div>
            </div>

            <div className="lg:w-1/2 text-center lg:text-left">
              <h3 className="text-2xl font-serif text-[#2C2C2C] mb-4">Contact Information</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <MapPin className="w-5 h-5 text-[#C9A86C]" />
                  <span className="text-[#4A4A4A]">{clinicInfo.address}</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <Phone className="w-5 h-5 text-[#C9A86C]" />
                  <span className="text-[#4A4A4A]">{clinicInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <Clock className="w-5 h-5 text-[#C9A86C]" />
                  <span className="text-[#4A4A4A]">{clinicInfo.hours}</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href={clinicInfo.telHref} className="px-6 py-3 bg-[#C9A86C] text-white rounded-full font-medium hover:bg-[#A8894F] transition-colors text-center">
                  Show Number
                </Link>
                <Link href={clinicInfo.whatsappHref} className="px-6 py-3 border-2 border-[#C9A86C] text-[#C9A86C] rounded-full font-medium hover:bg-[#C9A86C] hover:text-white transition-colors text-center inline-flex items-center justify-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
