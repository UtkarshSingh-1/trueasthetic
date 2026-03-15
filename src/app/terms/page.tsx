"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { clinicInfo } from "@/lib/site-data";

export default function TermsPage() {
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
                        <h1 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-12">Terms of Service</h1>

                        <div className="prose prose-luxury">
                            <p className="text-lg text-[#4A4A4A] mb-8">
                                Welcome to {clinicInfo.name}. By using our services and website, you agree to the following terms and conditions.
                            </p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">1. Clinical Consultations</h2>
                            <p className="text-[#6B6B6B] mb-6">All treatments are subject to a consultation. Our team reserves the right to refuse treatment if it is deemed inappropriate or unsafe.</p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">2. Cancellation Policy</h2>
                            <p className="text-[#6B6B6B] mb-6">We require at least 48 hours' notice for any appointment cancellations. Failure to provide notice may result in a cancellation fee.</p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">3. Results and Expectations</h2>
                            <p className="text-[#6B6B6B] mb-6">Aesthetic results vary by individual. While we strive for excellence and natural-looking outcomes, specific results cannot be guaranteed.</p>

                            <h2 className="text-2xl font-serif text-[#2C2C2C] mt-12 mb-6">4. Clinic Experience Standards</h2>
                            <p className="text-[#6B6B6B] mb-12">We are committed to providing a professional, calm, and hygienic environment. We expect all visitors to our clinic to respect our staff and care protocols.</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <BookingCTA />
        </main>
    );
}
