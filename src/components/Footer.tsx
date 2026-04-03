"use client";

import Link from "next/link";
import {
  HiOutlineMail,
  HiOutlinePhone,
} from "react-icons/hi";
import {
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const footerColumns = [
  {
    title: "Company",
    links: [
      { name: "Company Profile", href: "/#about" },
      { name: "Leadership Team", href: "#" },
      { name: "50+ Years of Legacy", href: "#" },
    ],
  },
  {
    title: "Projects",
    links: [
      { name: "Residential Projects", href: "/#projects" },
      { name: "Commercial Projects", href: "#" },
      { name: "Completed Projects", href: "#" },
      { name: "NRI Corner", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "CSR", href: "#" },
      { name: "Press Release", href: "#" },
      { name: "Investor Corner", href: "#" },
    ],
  },
  {
    title: "More",
    links: [
      { name: "Our Offices", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Awards", href: "#" },
      { name: "Blogs", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-border">
      {/* Divider line */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4">
        <div className="w-24 h-px bg-secondary" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Footer columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-dark text-[11px] tracking-[0.25em] uppercase font-semibold mb-5">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-dark/40 hover:text-secondary transition-colors text-[11px] tracking-[0.15em] uppercase"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact + Social */}
          <div className="col-span-2">
            <h3 className="text-secondary text-[11px] tracking-[0.25em] uppercase font-semibold mb-5">
              Enquire Now
            </h3>
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2 text-dark/50 text-sm">
                <HiOutlinePhone className="text-secondary text-xs" />
                <span className="font-light">+91 22 3064 3065</span>
              </div>
              <div className="flex items-center gap-2 text-dark/50 text-sm">
                <HiOutlineMail className="text-secondary text-xs" />
                <span className="font-light">sales@prestigeestates.com</span>
              </div>
            </div>

            <h3 className="text-secondary text-[11px] tracking-[0.25em] uppercase font-semibold mb-4">
              Follow
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-dark/30 hover:text-secondary transition-colors duration-300"
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border py-5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-dark/25 text-[10px] tracking-[0.15em] uppercase">
          <p>
            &copy; {new Date().getFullYear()} Prestige Estates. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-secondary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
