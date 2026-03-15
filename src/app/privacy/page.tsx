"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { clinicInfo } from "@/lib/site-data";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navigation />

            <section className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-12">Privacy Policy</h1>

                        <div className="prose prose-luxury">
                            <p className="text-lg text-[#4A4A4A] mb-8">
                                At {clinicInfo.name}, we are committed to protecting your privacy and personal data.
                                This policy outlines how we collect, use, and safeguard your information.
                            </p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">1. Information We Collect</h2>
                            <p className="text-[#6B6B6B] mb-6">We collect information that you provide directly to us when you book a consultation, sign up for our newsletter, or contact us. This may include your name, email address, phone number, and medical history relevant to your treatments.</p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">2. How We Use Your Information</h2>
                            <p className="text-[#6B6B6B] mb-6">Your information is used to provide clinical services, communicate with you about your appointments, and, with your consent, send you updates about our services.</p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">3. Data Security</h2>
                            <p className="text-[#6B6B6B] mb-6">We implement the highest standards of security to protect your personal and medical data. All medical records are stored in compliance with healthcare data protection regulations.</p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">4. Your Rights</h2>
                            <p className="text-[#6B6B6B] mb-12">You have the right to access, rectify, or delete your personal data at any time. Please contact us if you wish to exercise these rights.</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <BookingCTA />
        </main>
    );
}
