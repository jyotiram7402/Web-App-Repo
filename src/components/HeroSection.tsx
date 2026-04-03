"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import Link from "next/link";

export default function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.5,
      });
    }, textRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect fill='%23f5f5f0' width='1920' height='1080'/%3E%3C/svg%3E"
        >
          <source
            src="https://assets.mixkit.co/videos/4822/4822-720.mp4"
            type="video/mp4"
          />
        </video>
        {/* Light overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/50 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6"
          >
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Premium Living Redefined
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <h1
              className="hero-line heading-xl text-dark mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Where Luxury
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              className="hero-line heading-xl text-secondary mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Meets Legacy
            </h1>
          </div>

          <div className="overflow-hidden">
            <p className="hero-line text-dark/50 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
              Discover extraordinary residences crafted with uncompromising
              quality in the most coveted locations.
            </p>
          </div>

          <div className="overflow-hidden">
            <div className="hero-line flex flex-col sm:flex-row gap-4">
              <Link href="/#projects" className="btn-primary">
                Explore Projects
              </Link>
              <Link href="/#contact" className="btn-outline">
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-dark/30 text-[10px] tracking-[0.3em] uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border border-dark/20 rounded-full flex justify-center pt-1"
          >
            <div className="w-1 h-2 bg-secondary rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
