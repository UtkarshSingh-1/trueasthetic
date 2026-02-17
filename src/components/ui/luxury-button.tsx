"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface LuxuryButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  children: React.ReactNode;
}

const LuxuryButton = forwardRef<HTMLButtonElement, LuxuryButtonProps>(
  ({ className, variant = "primary", size = "md", glow = false, children, ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full overflow-hidden group";
    
    const variants = {
      primary: "bg-[#C9A86C] text-white hover:bg-[#A8894F] shadow-lg hover:shadow-xl",
      secondary: "bg-[#F5F0EB] text-[#2C2C2C] hover:bg-[#E8DDD4] shadow-md hover:shadow-lg",
      outline: "border-2 border-[#C9A86C] text-[#C9A86C] hover:bg-[#C9A86C] hover:text-white",
      ghost: "text-[#2C2C2C] hover:bg-[#F5F0EB]",
    };
    
    const sizes = {
      sm: "px-5 py-2.5 text-sm",
      md: "px-7 py-3.5 text-base",
      lg: "px-10 py-4 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          glow && "glow-gold-sm hover:glow-gold",
          className
        )}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      </motion.button>
    );
  }
);

LuxuryButton.displayName = "LuxuryButton";

export { LuxuryButton };
