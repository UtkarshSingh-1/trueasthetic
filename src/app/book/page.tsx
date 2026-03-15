import { Calendar, Clock, MapPin, Shield, Star } from "lucide-react";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { ConsultationForm } from "@/components/sections/consultation-form";
import { clinicInfo } from "@/lib/site-data";

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const defaultService = params.service;

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-20 bg-[#F5F0EB]/30 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A86C]/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-6">
              Book Appointment
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] mb-8">
              Consultation and <span className="text-gradient">Booking Page</span>
            </h1>
            <p className="text-lg text-[#6B6B6B] leading-relaxed">
              Choose the right service, share your concern, and let {clinicInfo.name} help you book a clinic visit in {clinicInfo.address}.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 xl:gap-16">
            <div>
              <h2 className="text-3xl font-serif text-[#2C2C2C] mb-8">What to Expect</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A86C]/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-[#C9A86C]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-[#2C2C2C] mb-2">Consultation First</h3>
                    <p className="text-[#6B6B6B]">
                      We begin with a clear discussion about your skin, hair, laser, or stretch mark concerns before recommending services.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A86C]/10 flex items-center justify-center shrink-0">
                    <Star className="w-6 h-6 text-[#C9A86C]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-[#2C2C2C] mb-2">Tailored Service Plan</h3>
                    <p className="text-[#6B6B6B]">
                      Each appointment is matched to your concern instead of using a one-size-fits-all treatment path.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A86C]/10 flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6 text-[#C9A86C]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-[#2C2C2C] mb-2">Clean and Hygienic Care</h3>
                    <p className="text-[#6B6B6B]">
                      The clinic experience is centered on hygiene, comfort, and practical aftercare guidance.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E8DDD4] p-5 bg-[#FDFBF8]">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin className="w-5 h-5 text-[#C9A86C]" />
                    <h3 className="font-medium text-[#2C2C2C]">Clinic Location</h3>
                  </div>
                  <p className="text-[#6B6B6B]">{clinicInfo.address}</p>
                </div>
                <div className="rounded-2xl border border-[#E8DDD4] p-5 bg-[#FDFBF8]">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="w-5 h-5 text-[#C9A86C]" />
                    <h3 className="font-medium text-[#2C2C2C]">Availability</h3>
                  </div>
                  <p className="text-[#6B6B6B]">{clinicInfo.hours}</p>
                </div>
              </div>
            </div>

            <ConsultationForm defaultService={defaultService} submitLabel="Request Consultation" />
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
