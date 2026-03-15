"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollAnimations() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize GSAP scroll animations
    const initScrollAnimations = () => {
      // Fade in up animations for sections
      gsap.utils.toArray<HTMLElement>(".fade-in-section").forEach((section) => {
        gsap.fromTo(
          section,
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Parallax effects for decorative elements
      gsap.utils.toArray<HTMLElement>(".parallax-element").forEach((element) => {
        gsap.to(element, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      // Scale animations
      gsap.utils.toArray<HTMLElement>(".scale-on-scroll").forEach((element) => {
        gsap.fromTo(
          element,
          {
            scale: 0.9,
            opacity: 0.8,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      initScrollAnimations();
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
