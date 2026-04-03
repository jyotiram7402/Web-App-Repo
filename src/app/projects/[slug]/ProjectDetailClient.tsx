"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Project } from "@/lib/types";
import { urlFor } from "@/lib/sanity";
import { placeholderImages } from "@/lib/demo-data";
import Gallery from "@/components/Gallery";
import Amenities from "@/components/Amenities";
import EnquiryForm from "@/components/EnquiryForm";
import ScrollReveal from "@/components/ScrollReveal";
import {
  HiOutlineLocationMarker,
  HiOutlineCurrencyRupee,
  HiOutlineHome,
  HiOutlineTemplate,
  HiOutlineDownload,
  HiOutlineArrowLeft,
} from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  project: Project;
}

function HeroImage3D({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [shinePos, setShinePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      setTransform(
        `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
      );
      setShinePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setTransform("perspective(1200px) rotateX(0) rotateY(0)");
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0"
      style={{
        transform,
        transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
        transformStyle: "preserve-3d",
      }}
    >
      <Image src={src} alt={alt} fill priority className="object-cover" sizes="100vw" />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${shinePos.x}% ${shinePos.y}%, rgba(255,255,255,0.12) 0%, transparent 55%)`,
        }}
      />
    </div>
  );
}

export default function ProjectDetailClient({ project }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".detail-hero-overlay", {
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const heroUrl =
    project.images?.[0]
      ? urlFor(project.images[0]).width(1920).height(1080).url()
      : placeholderImages.project(0);

  return (
    <div className="bg-white">
      {/* Hero Banner - compact */}
      <div ref={heroRef} className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <HeroImage3D src={heroUrl} alt={project.title} />
        <div className="detail-hero-overlay absolute inset-0 bg-gradient-to-t from-dark/60 via-dark/30 to-dark/10" />
      </div>

      {/* Project Title Section - below hero, no overlap */}
      <div className="bg-white py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-dark/40 hover:text-secondary text-xs tracking-[0.2em] uppercase mb-5 transition-colors"
          >
            <HiOutlineArrowLeft /> Back to Projects
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {project.status && (
              <span
                className={`inline-block px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase font-medium mb-4 ${
                  project.status === "live"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-amber-50 text-secondary border border-amber-200"
                }`}
              >
                {project.status === "live" ? "Ready to Move" : "Upcoming"}
              </span>
            )}
            <h1
              className="heading-xl text-dark mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {project.title}
            </h1>
            <div className="flex items-center gap-2 text-dark/50">
              <HiOutlineLocationMarker className="text-secondary text-lg" />
              <span className="text-lg font-light">{project.location}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quick Info Bar */}
      <div className="bg-cream border-y border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: HiOutlineCurrencyRupee,
                label: "Price",
                value: project.price || "On Request",
              },
              {
                icon: HiOutlineTemplate,
                label: "Size",
                value: project.size || "Various",
              },
              {
                icon: HiOutlineHome,
                label: "Type",
                value: project.type || "Residential",
              },
              {
                icon: HiOutlineLocationMarker,
                label: "Location",
                value: project.location,
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <item.icon className="text-secondary text-3xl shrink-0" />
                <div>
                  <p className="text-secondary text-sm md:text-base font-semibold uppercase tracking-[0.15em]">
                    {item.label}
                  </p>
                  <p className="text-dark text-lg md:text-xl font-medium mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
                Overview
              </span>
              <h2
                className="heading-md text-dark mt-4 mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                About This Project
              </h2>
              <p className="text-dark/45 text-lg leading-relaxed font-light">
                {project.description}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Gallery
            </span>
            <h2
              className="heading-md text-dark mt-4 mb-10"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Project Gallery
            </h2>
          </ScrollReveal>
          <Gallery images={project.images} title={project.title} />
        </div>
      </section>

      {/* Amenities */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
                Lifestyle
              </span>
              <h2
                className="heading-md text-dark mt-4 mb-10"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Amenities & Features
              </h2>
            </ScrollReveal>
            <Amenities amenities={project.amenities} />
          </div>
        </section>
      )}

      {/* Floor Plans */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Plans
            </span>
            <h2
              className="heading-md text-dark mt-4 mb-10"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Floor Plans
            </h2>
          </ScrollReveal>

          {project.floorPlans && project.floorPlans.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.floorPlans.map((plan, i) => (
                <div
                  key={i}
                  className="relative h-64 border border-border overflow-hidden group bg-white"
                >
                  <Image
                    src={urlFor(plan).width(600).height(400).url()}
                    alt={`Floor Plan ${i + 1}`}
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-border p-12 text-center bg-white">
              <HiOutlineTemplate className="text-secondary text-3xl mx-auto mb-4" />
              <p className="text-dark/30 font-light">
                Floor plans will be available soon. Contact us for more details.
              </p>
            </div>
          )}

          {project.brochureUrl && (
            <div className="mt-10 text-center">
              <a
                href={project.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <HiOutlineDownload />
                Download Brochure
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Location Map */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Location
            </span>
            <h2
              className="heading-md text-dark mt-4 mb-10"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Project Location
            </h2>
          </ScrollReveal>

          <div className="relative w-full h-[300px] md:h-[450px] border border-border overflow-hidden">
            {project.mapUrl ? (
              <iframe
                src={project.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${project.title} Location`}
              />
            ) : (
              <div className="w-full h-full bg-cream flex items-center justify-center">
                <div className="text-center">
                  <HiOutlineLocationMarker className="text-secondary text-3xl mx-auto mb-4" />
                  <p className="text-dark/50 text-lg font-light">
                    {project.location}
                  </p>
                  <p className="text-dark/25 text-sm mt-2 font-light">
                    Interactive map available upon enquiry
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <EnquiryForm projectTitle={project.title} />
    </div>
  );
}
