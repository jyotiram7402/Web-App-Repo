"use client";

import { useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/lib/types";
import { urlFor } from "@/lib/sanity";
import { placeholderImages } from "@/lib/demo-data";
import { HiOutlineLocationMarker } from "react-icons/hi";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [shinePos, setShinePos] = useState({ x: 50, y: 50 });

  const imageUrl = project.heroImage
    ? urlFor(project.heroImage).width(800).height(600).url()
    : project.images && project.images.length > 0
    ? urlFor(project.images[0]).width(800).height(600).url()
    : placeholderImages.project(index);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      setTransform(
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
      );
      setShinePos({
        x: (x / rect.width) * 100,
        y: (y / rect.height) * 100,
      });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/projects/${project.slug.current}`} className="group block">
        {/* 3D Image Container */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative overflow-hidden mb-6"
          style={{
            transform,
            transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
            <Image
              src={imageUrl}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* 3D Shine/Glare Effect */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${shinePos.x}% ${shinePos.y}%, rgba(255,255,255,0.25) 0%, transparent 60%)`,
              }}
            />

            {/* Edge shadow for depth */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_30px_rgba(0,0,0,0.1)]" />
          </div>

          {/* Status Badge */}
          {project.status && (
            <div className="absolute top-4 left-4 z-10">
              <span
                className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase font-medium backdrop-blur-sm ${
                  project.status === "live"
                    ? "bg-white/90 text-green-700"
                    : "bg-white/90 text-secondary"
                }`}
              >
                {project.status === "live" ? "Ready to Move" : "Upcoming"}
              </span>
            </div>
          )}
        </div>

        {/* Content - Kalpataru style: title left, description right */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-8">
          <div className="shrink-0">
            <h3
              className="text-xl md:text-2xl text-dark group-hover:text-secondary transition-colors duration-300 tracking-[0.08em] uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 text-dark/40 text-sm mt-1.5">
              <HiOutlineLocationMarker className="text-secondary text-xs" />
              <span className="font-light">{project.location}</span>
            </div>
          </div>

          <div className="md:text-right">
            {project.type && (
              <p className="text-dark/50 text-sm font-light">{project.type}</p>
            )}
            {project.price && (
              <p className="text-secondary text-sm font-medium mt-0.5">
                {project.price}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
