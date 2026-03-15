"use client";

import { clinicInfo, services } from "@/lib/site-data";

type ConsultationFormProps = {
  heading?: string;
  subheading?: string;
  defaultService?: string;
  submitLabel?: string;
  compact?: boolean;
};

export function ConsultationForm({
  heading = "Book a consultation",
  subheading = "Share your details and preferred service. Our team will help you schedule the right appointment.",
  defaultService,
  submitLabel = "Request Appointment",
  compact = false,
}: ConsultationFormProps) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-luxury border border-[#F5F0EB]">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-3">{heading}</h2>
        <p className="text-[#6B6B6B] leading-relaxed">{subheading}</p>
      </div>

      <form className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#4A4A4A]">Full Name</label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#4A4A4A]">Phone Number</label>
            <input
              type="tel"
              placeholder={clinicInfo.phone}
              className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#4A4A4A]">Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#4A4A4A]">Preferred Service</label>
            <select
              defaultValue={defaultService ?? ""}
              className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors appearance-none bg-white"
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.slug} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#4A4A4A]">Preferred Date</label>
            <input
              type="date"
              className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#4A4A4A]">Preferred Time</label>
            <select className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors appearance-none bg-white">
              <option>10:00 AM</option>
              <option>12:00 PM</option>
              <option>02:00 PM</option>
              <option>04:00 PM</option>
              <option>06:00 PM</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[#4A4A4A]">Tell us about your concern</label>
          <textarea
            rows={compact ? 4 : 5}
            placeholder="Skin concern, area to treat, previous treatments, or the kind of consultation you want."
            className="w-full px-4 py-3 rounded-xl border border-[#E8DDD4] focus:outline-none focus:border-[#C9A86C] transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-[#C9A86C] text-white rounded-xl font-medium hover:bg-[#A8894F] transition-all duration-300 shadow-lg glow-gold-sm"
        >
          {submitLabel}
        </button>
      </form>
    </div>
  );
}
