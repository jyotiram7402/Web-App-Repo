"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

interface EnquiryFormProps {
  projectTitle?: string;
}

export default function EnquiryForm({ projectTitle }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { ...formData, projectTitle });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <ScrollReveal direction="left">
            <span className="text-secondary text-xs tracking-[0.35em] uppercase font-medium">
              Get In Touch
            </span>
            <h2
              className="heading-lg text-dark mt-4 mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {projectTitle
                ? `Interested in ${projectTitle}?`
                : "Start Your Journey"}
            </h2>
            <p className="text-dark/40 text-lg leading-relaxed mb-10 font-light">
              {projectTitle
                ? "Fill in your details and our team will reach out with exclusive information about this project."
                : "Whether you're looking for your dream home or an investment opportunity, our experts are here to guide you every step of the way."}
            </p>

            <div className="border-t border-border pt-8 space-y-5">
              {[
                { label: "Email", value: "info@prestigeestates.com" },
                { label: "Phone", value: "+91 98765 43210" },
                { label: "Office", value: "Mumbai, Maharashtra, India" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="text-secondary text-xs tracking-[0.2em] uppercase w-16 shrink-0 pt-0.5">
                    {item.label}
                  </span>
                  <span className="text-dark/50 font-light">{item.value}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="right">
            <div className="bg-cream p-8 md:p-10 lg:p-12">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3
                    className="text-2xl text-dark mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Thank You!
                  </h3>
                  <p className="text-dark/40 font-light">
                    We&apos;ll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name *"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-white border border-border px-4 py-3.5 text-dark placeholder:text-dark/25 focus:outline-none focus:border-secondary transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address *"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-white border border-border px-4 py-3.5 text-dark placeholder:text-dark/25 focus:outline-none focus:border-secondary transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-white border border-border px-4 py-3.5 text-dark placeholder:text-dark/25 focus:outline-none focus:border-secondary transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Your Message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-white border border-border px-4 py-3.5 text-dark placeholder:text-dark/25 focus:outline-none focus:border-secondary transition-colors resize-none text-sm"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
