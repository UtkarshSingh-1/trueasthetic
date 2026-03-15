"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/navigation";
import { EducationSection } from "@/components/sections/education-section";
import { BookingCTA } from "@/components/sections/booking-cta";

export default function ArticlesPage() {
    return (
        <main className="min-h-screen">
            <Navigation />

            <section className="pt-32 pb-16 bg-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-6">
                            Knowledge Hub
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] mb-8">
                            Aesthetic <span className="text-gradient">Insights</span>
                        </h1>
                        <p className="text-lg text-[#6B6B6B] leading-relaxed">
                            Explore our collection of expert-written articles, guides, and updates
                            on the latest in aesthetic medicine and clinical excellence.
                        </p>
                    </motion.div>
                </div>
            </section>

            <EducationSection />

            <BookingCTA />
        </main>
    );
}
