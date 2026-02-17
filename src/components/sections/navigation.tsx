"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "Results", href: "#results" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Membership", href: "#membership" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-3 md:py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 sm:gap-3 group min-w-0">
              <div className={cn(
                "w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors duration-300 shrink-0",
                isScrolled ? "bg-[#C9A86C]" : "bg-white/20 backdrop-blur-sm"
              )}>
                <span className={cn(
                  "font-serif text-base sm:text-lg transition-colors duration-300",
                  isScrolled ? "text-white" : "text-[#C9A86C]"
                )}>
                  T
                </span>
              </div>
              <span className={cn(
                "font-serif text-lg sm:text-xl transition-colors duration-300 whitespace-nowrap",
                isScrolled ? "text-[#2C2C2C]" : "text-[#2C2C2C]"
              )}>
                <span className="sm:hidden">TRUE</span>
                <span className="hidden sm:inline">
                  TRUE <span className="text-[#C9A86C]">Aesthetic</span>
                </span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-300 hover:text-[#C9A86C]",
                    isScrolled ? "text-[#4A4A4A]" : "text-[#4A4A4A]"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+442012345678"
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:text-[#C9A86C]",
                  isScrolled ? "text-[#4A4A4A]" : "text-[#4A4A4A]"
                )}
              >
                <Phone className="w-4 h-4" />
                <span>+44 20 1234 5678</span>
              </a>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "px-5 py-2.5 rounded-full font-medium transition-all duration-300",
                  isScrolled
                    ? "bg-[#C9A86C] text-white hover:bg-[#A8894F]"
                    : "bg-[#2C2C2C] text-white hover:bg-[#4A4A4A]"
                )}
              >
                Book Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={cn(
                "lg:hidden p-2 rounded-full transition-colors duration-300 shrink-0",
                isScrolled ? "text-[#2C2C2C]" : "text-[#2C2C2C]"
              )}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="p-6">
                {/* Close button */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif text-xl text-[#2C2C2C]">
                    TRUE <span className="text-[#C9A86C]">Aesthetic</span>
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-full hover:bg-[#F5F0EB] transition-colors"
                  >
                    <X className="w-6 h-6 text-[#2C2C2C]" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-4 mb-8">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-3 text-lg text-[#2C2C2C] font-medium border-b border-[#E8DDD4] hover:text-[#C9A86C] transition-colors"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-3"
                >
                  <button className="w-full py-3 bg-[#C9A86C] text-white rounded-full font-medium hover:bg-[#A8894F] transition-colors">
                    Book Consultation
                  </button>
                  <a
                    href="tel:+442012345678"
                    className="flex items-center justify-center gap-2 py-3 text-[#4A4A4A] font-medium"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+44 20 1234 5678</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
