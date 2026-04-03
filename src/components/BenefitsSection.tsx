"use client";

import ScrollReveal from "./ScrollReveal";
import {
  HiOutlineShieldCheck,
  HiOutlineLocationMarker,
  HiOutlineSparkles,
  HiOutlineCube,
  HiOutlineGlobe,
  HiOutlineStar,
} from "react-icons/hi";

const benefits = [
  {
    icon: HiOutlineShieldCheck,
    title: "Trusted Legacy",
    description:
      "Over 25 years of delivering premium real estate with unwavering commitment to quality and trust.",
  },
  {
    icon: HiOutlineLocationMarker,
    title: "Prime Locations",
    description:
      "Strategically located projects in the most sought-after neighborhoods with excellent connectivity.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Luxury Finishes",
    description:
      "Premium materials and finishes sourced from around the world, ensuring every detail is perfect.",
  },
  {
    icon: HiOutlineCube,
    title: "Smart Design",
    description:
      "Thoughtfully designed spaces that maximize utility while maintaining aesthetic elegance.",
  },
  {
    icon: HiOutlineGlobe,
    title: "Sustainable Living",
    description:
      "Eco-conscious development practices including rainwater harvesting, solar power, and green spaces.",
  },
  {
    icon: HiOutlineStar,
    title: "World-Class Amenities",
    description:
      "Resort-style amenities including pools, gyms, spas, and curated lifestyle experiences.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Why Choose Us
            </span>
            <h2
              className="heading-lg text-dark mt-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              The Prestige <span className="text-secondary">Advantage</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {benefits.map((benefit, i) => (
            <ScrollReveal key={benefit.title} delay={i * 0.08}>
              <div className="group p-8 md:p-10 bg-white hover:bg-cream transition-all duration-500 h-full">
                <benefit.icon className="text-secondary text-2xl mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3
                  className="text-lg text-dark mb-3 tracking-[0.05em]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {benefit.title}
                </h3>
                <p className="text-dark/40 leading-relaxed text-sm font-light">
                  {benefit.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
