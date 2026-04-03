"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "./ScrollReveal";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function HighlightSection() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".parallax-image", {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, imageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section-padding bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image with Parallax */}
          <ScrollReveal direction="left">
            <div
              ref={imageRef}
              className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden"
            >
              <div
                className="parallax-image absolute inset-0 w-full h-[130%] bg-cover bg-center"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='1000'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23e8e0d4'/%3E%3Cstop offset='50%25' style='stop-color:%23c9a96e;stop-opacity:0.2'/%3E%3Cstop offset='100%25' style='stop-color:%23f0ebe4'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='1000' fill='url(%23g)'/%3E%3Ctext x='400' y='500' font-family='serif' font-size='28' fill='%23b8860b' text-anchor='middle'%3ELuxury Living%3C/text%3E%3C/svg%3E")`,
                }}
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="lg:pl-8">
            <ScrollReveal direction="right">
              <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
                About Us
              </span>
              <h2
                className="heading-lg text-dark mt-4 mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Crafting Timeless
                <br />
                <span className="text-secondary">Living Spaces</span>
              </h2>
              <p className="text-dark/50 text-lg leading-relaxed mb-6 font-light">
                With over two decades of excellence, Prestige Estates has been
                at the forefront of luxury real estate development. Our
                commitment to quality, innovation, and customer satisfaction has
                made us one of the most trusted names in the industry.
              </p>
              <p className="text-dark/40 leading-relaxed mb-10 font-light">
                Every project we undertake is a testament to our vision of
                creating living spaces that transcend the ordinary. From
                meticulous planning to flawless execution, we ensure that every
                detail reflects our unwavering commitment to excellence.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 md:gap-8 mb-10 border-t border-border pt-8">
                {[
                  { number: "25+", label: "Years" },
                  { number: "150+", label: "Projects" },
                  { number: "10K+", label: "Families" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-3xl md:text-4xl text-secondary font-normal"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {stat.number}
                    </p>
                    <p className="text-dark/40 text-xs tracking-[0.2em] uppercase mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link href="/#projects" className="btn-outline">
                View All Projects
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
