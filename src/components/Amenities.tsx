"use client";

import { motion } from "framer-motion";
import { Amenity } from "@/lib/types";
import {
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineHeart,
  HiOutlineStar,
  HiOutlineGlobe,
  HiOutlineCube,
  HiOutlineLightningBolt,
  HiOutlineDesktopComputer,
  HiOutlineUserGroup,
  HiOutlineHome,
  HiOutlineFilm,
  HiOutlineBriefcase,
} from "react-icons/hi";
import { GiTennisCourt, GiRunningShoe } from "react-icons/gi";
import { MdOutlinePool, MdOutlineSpa, MdOutlineYard } from "react-icons/md";
import { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  pool: MdOutlinePool,
  fitness: HiOutlineLightningBolt,
  garden: MdOutlineYard,
  club: HiOutlineUserGroup,
  kids: HiOutlineHeart,
  security: HiOutlineShieldCheck,
  concierge: HiOutlineStar,
  lounge: HiOutlineHome,
  yoga: HiOutlineSparkles,
  ev: HiOutlineGlobe,
  smart: HiOutlineDesktopComputer,
  spa: MdOutlineSpa,
  theater: HiOutlineFilm,
  business: HiOutlineBriefcase,
  jogging: GiRunningShoe,
  tennis: GiTennisCourt,
};

interface AmenitiesProps {
  amenities: Amenity[];
}

export default function Amenities({ amenities }: AmenitiesProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {amenities.map((amenity, i) => {
        const Icon = iconMap[amenity.icon || ""] || HiOutlineCube;
        return (
          <motion.div
            key={amenity._key || i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group flex flex-col items-center text-center p-6 border border-border hover:border-secondary/30 bg-white hover:bg-cream transition-all duration-300"
          >
            <Icon className="text-secondary text-2xl mb-3 group-hover:scale-110 transition-transform" />
            <span className="text-dark/50 text-xs tracking-[0.1em] uppercase group-hover:text-dark transition-colors">
              {amenity.name}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
