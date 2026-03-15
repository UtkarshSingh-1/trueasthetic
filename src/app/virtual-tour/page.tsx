"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { Play, Maximize, MapPin } from "lucide-react";
import { clinicInfo } from "@/lib/site-data";

export default function VirtualTourPage() {
    return (
        <main className="min-h-screen bg-[#2C2C2C]">
            <Navigation />

            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/20 text-[#C9A86C] text-sm font-medium mb-6 backdrop-blur-sm">
                            Clinic Preview
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8">
                            Explore <span className="text-[#C9A86C]">{clinicInfo.name}</span>
                        </h1>
                        <p className="text-lg text-white/70 leading-relaxed">
                            Take a quick look at the clinic atmosphere before your appointment and get familiar with the experience at {clinicInfo.address}.
                        </p>
                    </motion.div>

                    {/* Virtual Tour Player Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group border border-white/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#3D3D3D] to-[#1A1A1A] flex items-center justify-center">
                            <div className="text-center">
                                <div className="w-24 h-24 rounded-full bg-[#C9A86C]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Play className="w-10 h-10 text-[#C9A86C] fill-[#C9A86C]/20" />
                                </div>
                                <p className="text-white font-medium text-xl">Launch 3D Experience</p>
                                <p className="text-white/40 text-sm mt-2">Requires WebGL 2.0</p>
                            </div>
                        </div>

                        {/* Interface overlays */}
                        <div className="absolute top-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                            <MapPin className="w-4 h-4 text-[#C9A86C]" />
                            <span className="text-white/90 text-sm">{clinicInfo.address}</span>
                        </div>

                        <div className="absolute bottom-6 right-6 p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                            <Maximize className="w-5 h-5 text-white" />
                        </div>
                    </motion.div>
                </div>
            </section>

            <BookingCTA />
        </main>
    );
}
