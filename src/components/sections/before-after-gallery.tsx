"use client";

import { useEffect, useRef, useState, memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";
import Image from "next/image";

interface BeforeAfterCard {
  id: string;
  treatment: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}

const treatmentFilters = ["All", "Facial", "Peel", "Laser", "Stretch Marks", "Consultation"];

const beforeAfterData: BeforeAfterCard[] = [
  {
    id: "1",
    treatment: "Facial",
    beforeImage: "/images/before-1.png",
    afterImage: "/images/after-1.png",
    description: "Brighter, more refreshed skin texture after facial care",
  },
  {
    id: "2",
    treatment: "Peel",
    beforeImage: "/images/before-2.png",
    afterImage: "/images/after-2.png",
    description: "Pigmentation-focused skin renewal with a smoother finish",
  },
  {
    id: "3",
    treatment: "Laser",
    beforeImage: "/images/before-3.png",
    afterImage: "/images/after-3.png",
    description: "Laser hair reduction progress with smoother skin maintenance",
  },
  {
    id: "4",
    treatment: "Consultation",
    beforeImage: "/images/before-4.png",
    afterImage: "/images/after-4.png",
    description: "A guided consultation can shape a clearer long-term treatment plan",
  },
  {
    id: "5",
    treatment: "Stretch Marks",
    beforeImage: "/images/before-5.png",
    afterImage: "/images/after-5.png",
    description: "Visible texture improvement with a targeted stretch mark plan",
  },
  {
    id: "6",
    treatment: "Facial",
    beforeImage: "/images/before-6.png",
    afterImage: "/images/after-6.png",
    description: "Healthy glow maintenance with regular facial support",
  },
];

const BeforeAfterSlider = memo(({ card }: { card: BeforeAfterCard }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };

    document.addEventListener("mouseup", handleGlobalMouseUp);
    document.addEventListener("touchend", handleGlobalMouseUp);

    return () => {
      document.removeEventListener("mouseup", handleGlobalMouseUp);
      document.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group"
    >
      <div
        ref={containerRef}
        className="relative aspect-[4/5] rounded-2xl overflow-hidden cursor-ew-resize shadow-card hover:shadow-luxury transition-shadow duration-500 bg-[#E8DDD4]"
        onMouseDown={() => {
          isDragging.current = true;
        }}
        onMouseUp={() => {
          isDragging.current = false;
        }}
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchStart={() => {
          isDragging.current = true;
        }}
        onTouchEnd={() => {
          isDragging.current = false;
        }}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        <div className="absolute inset-0">
          <Image
            src={card.beforeImage}
            alt={`${card.treatment} Before`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
          <Image
            src={card.afterImage}
            alt={`${card.treatment} After`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-1 bg-[#C9A86C] z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border-2 border-[#C9A86C] flex items-center justify-center">
            <GripVertical className="w-4 h-4 text-[#C9A86C]" />
          </div>
        </div>

        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#4A4A4A] z-20">
          Before
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#C9A86C]/90 backdrop-blur-sm text-xs font-medium text-white z-20">
          After
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <p className="text-white text-sm">{card.description}</p>
        </div>
      </div>

      <div className="mt-4 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-[#F5F0EB] text-sm font-medium text-[#4A4A4A]">
          {card.treatment}
        </span>
      </div>
    </motion.div>
  );
});

BeforeAfterSlider.displayName = "BeforeAfterSlider";

export function BeforeAfterGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredData = beforeAfterData.filter(
    (item) => activeFilter === "All" || item.treatment === activeFilter
  );

  return (
    <section className="py-24 bg-[#F5F0EB]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
            Real Results
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">Before & After Gallery</h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Explore visual examples inspired by the kind of skin and laser improvements clients come in for.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {treatmentFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeFilter === filter
                  ? "bg-[#C9A86C] text-white shadow-lg"
                  : "bg-white text-[#4A4A4A] hover:bg-[#E8DDD4] shadow-sm"
              )}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredData.map((card) => (
              <BeforeAfterSlider key={card.id} card={card} />
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#6B6B6B] mb-4">Drag the slider to compare before and after views</p>
          <button className="inline-flex items-center gap-2 text-[#C9A86C] font-medium hover:text-[#A8894F] transition-colors">
            View Full Gallery
            <span className="text-xl">-&gt;</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
