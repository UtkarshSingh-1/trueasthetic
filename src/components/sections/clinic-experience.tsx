"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, MapPin, Phone, Shield, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Medical Grade Standards",
    description: "CQC registered clinic with the highest safety protocols",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Expert Medical Team",
    description: "Led by qualified doctors with 15+ years experience",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Flexible Appointments",
    description: "Early morning and evening slots available",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Luxury Experience",
    description: "Calming environment designed for your comfort",
  },
];

const clinicImages = [
  {
    src: "/images/clinic-interior.png",
    alt: "Reception Area",
    caption: "Welcoming Reception",
  },
  {
    src: "/images/clinic-interior.png",
    alt: "Treatment Room",
    caption: "Private Treatment Suite",
  },
  {
    src: "/images/clinic-interior.png",
    alt: "Consultation Room",
    caption: "Consultation Space",
  },
];

export function ClinicExperience() {
  return (
    <section className="py-24 bg-[#F5F0EB] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C9A86C]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      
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
            Our Space
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            The TRUE Experience
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Step into a space designed for calm, privacy, and luxury. 
            Every detail has been carefully considered for your comfort.
          </p>
        </motion.div>

        {/* Image Gallery */}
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
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-medium text-lg">{image.caption}</p>
              </div>

              {/* Frame */}
              <div className="absolute inset-4 border border-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Features Grid */}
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
              <h3 className="font-serif text-lg text-[#2C2C2C] mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#6B6B6B]">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-luxury"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Map placeholder */}
            <div className="lg:w-1/2 aspect-video lg:aspect-auto lg:h-64 rounded-2xl bg-gradient-to-br from-[#E8DDD4] to-[#F5F0EB] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-[#C9A86C] mx-auto mb-2" />
                <p className="text-[#4A4A4A]">Map View</p>
              </div>
            </div>

            {/* Info */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h3 className="text-2xl font-serif text-[#2C2C2C] mb-4">
                Visit Our Clinic
              </h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <MapPin className="w-5 h-5 text-[#C9A86C]" />
                  <span className="text-[#4A4A4A]">
                    123 Harley Street, London W1G 7JQ
                  </span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <Phone className="w-5 h-5 text-[#C9A86C]" />
                  <span className="text-[#4A4A4A]">+44 (0)20 1234 5678</span>
                </div>
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <Clock className="w-5 h-5 text-[#C9A86C]" />
                  <span className="text-[#4A4A4A]">
                    Mon-Sat: 9am - 7pm | Sun: Closed
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="px-6 py-3 bg-[#C9A86C] text-white rounded-full font-medium hover:bg-[#A8894F] transition-colors">
                  Get Directions
                </button>
                <button className="px-6 py-3 border-2 border-[#C9A86C] text-[#C9A86C] rounded-full font-medium hover:bg-[#C9A86C] hover:text-white transition-colors">
                  Virtual Tour
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
