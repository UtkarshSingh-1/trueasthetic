import {
  Droplets,
  Heart,
  ScanFace,
  Sparkles,
  Sun,
  Waves,
  type LucideIcon,
} from "lucide-react";

export const clinicInfo = {
  name: "Skin Solutions",
  fullName: "Skin Solutions (Skin - Hair - Laser)",
  shortTagline: "Skin, hair, and laser care tailored around your goals.",
  heroTagline: "Clinical skin, hair, and laser treatments with a calm consultation-first approach.",
  phone: "07947436062",
  telHref: "tel:07947436062",
  whatsappHref: "https://wa.me/917947436062",
  address: "Swaroop Nagar, Kanpur",
  hours: "Open daily from 10:00 AM",
  rating: "4.8",
  ratingCount: "35 Ratings",
  yearsInHealthcare: "3 Years in Healthcare",
  trustNote: '"Clean & hygienic" - 9 Suggestions',
  specialties: ["Facial", "Stretch Marks", "Laser Care"],
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  concerns: string[];
  benefits: string[];
  steps: string[];
  idealFor: string[];
};

export const services: Service[] = [
  {
    slug: "hydrafacial",
    name: "Hydrafacial",
    shortName: "Facial",
    icon: Sparkles,
    summary: "Deep cleansing, hydration, and glow restoration for tired or congested skin.",
    description:
      "Our Hydrafacial sessions combine cleansing, exfoliation, extraction, and hydration to leave your skin clearer, smoother, and visibly refreshed with minimal downtime.",
    concerns: ["Dullness", "Dehydration", "Congested pores", "Uneven texture"],
    benefits: ["Instant glow", "Refined pores", "Gentle exfoliation", "Fresh hydrated finish"],
    steps: ["Skin analysis", "Cleanse and exfoliate", "Hydration infusion", "Aftercare plan"],
    idealFor: ["Bridal prep", "Monthly maintenance", "Event-ready skin"],
  },
  {
    slug: "chemical-peel",
    name: "Chemical Peel",
    shortName: "Peel",
    icon: Sun,
    summary: "Target pigmentation, acne marks, and uneven tone with medically guided peeling.",
    description:
      "Chemical peels help improve skin clarity, reduce post-acne marks, and support smoother, brighter skin through controlled resurfacing matched to your skin type.",
    concerns: ["Pigmentation", "Acne marks", "Tanning", "Rough texture"],
    benefits: ["Brighter complexion", "Smoother skin texture", "Tone correction", "Custom peel strength"],
    steps: ["Consultation", "Skin prep", "Peel application", "Recovery guidance"],
    idealFor: ["Pigmentation-prone skin", "Post-acne care", "Seasonal skin reset"],
  },
  {
    slug: "stretch-mark-treatment",
    name: "Stretch Mark Treatment",
    shortName: "Stretch Marks",
    icon: Waves,
    summary: "Focused treatment plans to soften the appearance of stretch marks over time.",
    description:
      "We build stretch mark treatment plans using clinic-based techniques that aim to improve texture, stimulate collagen, and gradually reduce the visibility of marks.",
    concerns: ["Body texture changes", "Post-pregnancy marks", "Weight-change marks", "Confidence concerns"],
    benefits: ["Texture improvement", "Targeted body care", "Layered treatment planning", "Progress tracking"],
    steps: ["Assessment", "Area mapping", "Session planning", "Review and maintenance"],
    idealFor: ["Abdomen", "Thighs", "Arms", "Postpartum recovery support"],
  },
  {
    slug: "laser-hair-reduction",
    name: "Laser Hair Reduction",
    shortName: "Laser",
    icon: Droplets,
    summary: "Reduce unwanted hair growth with a structured laser treatment program.",
    description:
      "Laser hair reduction sessions are planned around your skin and hair profile to help reduce regrowth while keeping treatment comfortable and practical.",
    concerns: ["Unwanted hair", "Frequent shaving", "Ingrown hair", "Maintenance fatigue"],
    benefits: ["Long-term reduction", "Smoother skin", "Lower shaving frequency", "Multiple body areas covered"],
    steps: ["Patch test", "Session scheduling", "Laser treatment", "Follow-up guidance"],
    idealFor: ["Face", "Underarms", "Arms", "Legs"],
  },
  {
    slug: "anti-ageing-treatment",
    name: "Anti-Ageing Skin Care",
    shortName: "Anti-Ageing",
    icon: Heart,
    summary: "Custom anti-ageing protocols designed around firmness, texture, and healthy skin aging.",
    description:
      "Our anti-ageing care focuses on skin quality first, combining clinical treatments and home-care guidance to support smoother, firmer, healthier-looking skin.",
    concerns: ["Fine lines", "Loss of glow", "Texture changes", "Ageing skin support"],
    benefits: ["Personalized planning", "Skin-first approach", "Healthy ageing support", "Improved radiance"],
    steps: ["Detailed consultation", "Treatment mapping", "Clinic sessions", "Home-care recommendations"],
    idealFor: ["Preventive care", "Maintenance plans", "Combination skin rejuvenation"],
  },
  {
    slug: "skin-consultation",
    name: "Advanced Skin Consultation",
    shortName: "Consultation",
    icon: ScanFace,
    summary: "A full clinic consultation to match the right service to your skin, hair, or laser goals.",
    description:
      "Not sure where to start? Our consultation appointment helps identify your concerns, prioritize treatment options, and create a realistic, step-by-step care plan.",
    concerns: ["Unclear treatment choice", "Multiple concerns", "Skin planning", "Routine confusion"],
    benefits: ["Clear recommendations", "Goal-based planning", "Better treatment matching", "Confidence before booking"],
    steps: ["History and concern review", "Assessment", "Recommended plan", "Booking next steps"],
    idealFor: ["First-time visitors", "Complex concerns", "Combination treatment planning"],
  },
];

export const serviceMap = Object.fromEntries(services.map((service) => [service.slug, service]));
