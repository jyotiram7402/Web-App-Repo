"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import ScrollReveal from "./ScrollReveal";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";

interface ProjectSliderProps {
  projects: Project[];
}

export default function ProjectSlider({ projects }: ProjectSliderProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <div>
              <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
                Featured
              </span>
              <h2
                className="heading-lg text-dark mt-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Signature Projects
              </h2>
            </div>
            <div className="flex gap-3">
              <button
                ref={prevRef}
                className="w-11 h-11 border border-border hover:border-secondary hover:text-secondary flex items-center justify-center transition-all text-dark/40"
                aria-label="Previous"
              >
                <HiOutlineArrowLeft size={16} />
              </button>
              <button
                ref={nextRef}
                className="w-11 h-11 border border-border hover:border-secondary hover:text-secondary flex items-center justify-center transition-all text-dark/40"
                aria-label="Next"
              >
                <HiOutlineArrowRight size={16} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={32}
            slidesPerView={1}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              if (
                swiper.params.navigation &&
                typeof swiper.params.navigation !== "boolean"
              ) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!overflow-visible"
          >
            {projects.map((project, i) => (
              <SwiperSlide key={project._id}>
                <ProjectCard project={project} index={i} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </ScrollReveal>
    </section>
  );
}
