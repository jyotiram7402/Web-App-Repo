"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SanityImage } from "@/lib/types";
import { urlFor } from "@/lib/sanity";
import { placeholderImages } from "@/lib/demo-data";
import {
  HiX,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi";

interface GalleryProps {
  images?: SanityImage[];
  title: string;
}

function GalleryImage({
  src,
  alt,
  className,
  onClick,
}: {
  src: string;
  alt: string;
  className: string;
  onClick: () => void;
}) {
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
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      setTransform(
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
      );
      setShinePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setTransform("perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)");
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden cursor-pointer group ${className}`}
      style={{
        transform,
        transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1)",
        transformStyle: "preserve-3d",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${shinePos.x}% ${shinePos.y}%, rgba(255,255,255,0.2) 0%, transparent 60%)`,
        }}
      />
      <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-all duration-300 flex items-center justify-center">
        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-xs tracking-[0.25em] uppercase font-medium drop-shadow-lg">
          View
        </span>
      </div>
    </div>
  );
}

export default function Gallery({ images, title }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryImages = images?.length
    ? images.map((img) => urlFor(img).width(1200).height(800).url())
    : Array.from({ length: 6 }, (_, i) => placeholderImages.project(i));

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const navigate = (direction: number) => {
    setCurrentIndex(
      (prev) =>
        (prev + direction + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {galleryImages.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <GalleryImage
              src={src}
              alt={`${title} - Image ${i + 1}`}
              className={
                i === 0
                  ? "col-span-2 row-span-2 h-64 md:h-96"
                  : "h-32 md:h-44"
              }
              onClick={() => openLightbox(i)}
            />
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/90 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white z-10"
              aria-label="Close"
            >
              <HiX size={32} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-4 md:left-8 text-white/50 hover:text-white z-10"
              aria-label="Previous"
            >
              <HiOutlineChevronLeft size={40} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-4 md:right-8 text-white/50 hover:text-white z-10"
              aria-label="Next"
            >
              <HiOutlineChevronRight size={40} />
            </button>

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-[90vw] h-[70vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[currentIndex]}
                alt={`${title} - Image ${currentIndex + 1}`}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>

            <div className="absolute bottom-6 text-white/40 text-sm">
              {currentIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
