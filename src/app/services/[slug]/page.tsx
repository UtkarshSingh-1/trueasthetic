import { notFound } from "next/navigation";
import { Navigation } from "@/components/sections/navigation";
import { BookingCTA } from "@/components/sections/booking-cta";
import { ConsultationForm } from "@/components/sections/consultation-form";
import { clinicInfo, serviceMap, services } from "@/lib/site-data";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceMap[slug];

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-16 bg-[#F5F0EB]/30 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-6">
                <service.icon className="w-4 h-4" />
                {service.shortName}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] mb-6">
                {service.name}
              </h1>
              <p className="text-lg text-[#6B6B6B] leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/book?service=${encodeURIComponent(service.name)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C9A86C] text-white font-medium hover:bg-[#A8894F] transition-colors"
                >
                  Book Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={clinicInfo.telHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#C9A86C] text-[#C9A86C] font-medium hover:bg-[#C9A86C] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {clinicInfo.phone}
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#E8DDD4] shadow-card p-6 sm:p-8">
              <h2 className="text-2xl font-serif text-[#2C2C2C] mb-6">Quick Clinic Details</h2>
              <div className="space-y-4 text-[#4A4A4A]">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#C9A86C]" />
                  <span>{clinicInfo.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C9A86C]" />
                  <span>{clinicInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A86C]" />
                  <span>{clinicInfo.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A86C]" />
                  <span>{clinicInfo.trustNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 xl:gap-16">
            <div className="space-y-8">
              <div className="rounded-3xl border border-[#E8DDD4] p-6 sm:p-8">
                <h2 className="text-2xl font-serif text-[#2C2C2C] mb-5">Common concerns</h2>
                <div className="flex flex-wrap gap-3">
                  {service.concerns.map((concern) => (
                    <span key={concern} className="px-4 py-2 rounded-full bg-[#F5F0EB] text-[#4A4A4A] text-sm">
                      {concern}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8DDD4] p-6 sm:p-8">
                <h2 className="text-2xl font-serif text-[#2C2C2C] mb-5">Benefits</h2>
                <div className="space-y-4">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C9A86C] mt-0.5 shrink-0" />
                      <span className="text-[#4A4A4A]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8DDD4] p-6 sm:p-8">
                <h2 className="text-2xl font-serif text-[#2C2C2C] mb-5">How the consultation works</h2>
                <div className="space-y-4">
                  {service.steps.map((step, index) => (
                    <div key={step} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] flex items-center justify-center shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-[#4A4A4A] pt-1">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <ConsultationForm
              defaultService={service.name}
              heading={`Book ${service.name}`}
              subheading={`Send your details and request a consultation for ${service.name}.`}
              submitLabel={`Request ${service.shortName} Consultation`}
            />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#2C2C2C] text-white p-8 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-serif mb-4">Who this service is ideal for</h2>
            <div className="flex flex-wrap gap-3">
              {service.idealFor.map((item) => (
                <span key={item} className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
