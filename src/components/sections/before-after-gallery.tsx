"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";

interface BeforeAfterCard {
  id: string;
  treatment: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}

const treatmentFilters = ["All", "Botox", "Fillers", "Skin", "PRP", "Lips"];

const beforeAfterData: BeforeAfterCard[] = [
  {
    id: "1",
    treatment: "Botox",
    beforeImage: "/images/before-1.png",
    afterImage: "/images/after-1.png",
    description: "Smooth forehead lines with natural expression preserved",
  },
  {
    id: "2",
    treatment: "Fillers",
    beforeImage: "/images/before-2.png",
    afterImage: "/images/after-2.png",
    description: "Cheek enhancement restoring youthful volume",
  },
  {
    id: "3",
    treatment: "Lips",
    beforeImage: "/images/before-3.png",
    afterImage: "/images/after-3.png",
    description: "Subtle lip enhancement with natural proportions",
  },
  {
    id: "4",
    treatment: "Skin",
    beforeImage: "/images/before-4.png",
    afterImage: "/images/after-4.png",
    description: "Skin rejuvenation for radiant complexion",
  },
  {
    id: "5",
    treatment: "PRP",
    beforeImage: "/images/before-5.png",
    afterImage: "/images/after-5.png",
    description: "PRP therapy for natural skin renewal",
  },
  {
    id: "6",
    treatment: "Botox",
    beforeImage: "/images/before-6.png",
    afterImage: "/images/after-6.png",
    description: "Crow's feet treatment maintaining natural smile",
  },
];

function BeforeAfterSlider({ card }: { card: BeforeAfterCard }) {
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

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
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
        className="relative aspect-[4/5] rounded-2xl overflow-hidden cursor-ew-resize shadow-card hover:shadow-luxury transition-shadow duration-500"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* Before Image (Background) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8DDD4] to-[#F5F0EB]">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[#C9A86C] text-lg font-medium">Before</span>
          </div>
        </div>

        {/* After Image (Clip) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#F5F0EB] to-white"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[#C9A86C] text-lg font-medium">After</span>
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-[#C9A86C] cursor-ew-resize z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border-2 border-[#C9A86C] flex items-center justify-center">
            <GripVertical className="w-4 h-4 text-[#C9A86C]" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#4A4A4A]">
          Before
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#C9A86C]/90 backdrop-blur-sm text-xs font-medium text-white">
          After
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white text-sm">{card.description}</p>
        </div>
      </div>

      {/* Treatment Label */}
      <div className="mt-4 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-[#F5F0EB] text-sm font-medium text-[#4A4A4A]">
          {card.treatment}
        </span>
      </div>
    </motion.div>
  );
}

export function BeforeAfterGallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredData = beforeAfterData.filter(
    (item) => activeFilter === "All" || item.treatment === activeFilter
  );

  return (
    <section className="py-24 bg-[#F5F0EB]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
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
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            Before & After Gallery
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Explore our transformation gallery. Every result reflects our commitment 
            to natural, refined beauty enhancement.
          </p>
        </motion.div>

        {/* Filter Tabs */}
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredData.map((card) => (
              <BeforeAfterSlider key={card.id} card={card} />
            ))}
          </AnimatePresence>
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#6B6B6B] mb-4">
            Drag the slider to compare before and after results
          </p>
          <button className="inline-flex items-center gap-2 text-[#C9A86C] font-medium hover:text-[#A8894F] transition-colors">
            View Full Gallery
            <span className="text-xl">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
