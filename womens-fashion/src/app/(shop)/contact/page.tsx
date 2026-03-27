"use client";

import { useState } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  Clock,
  MapPin,
  Send,
} from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const whatsappMessage = encodeURIComponent(
      `Hi GlamStore!\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message: ${message}`
    );
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappMessage}`,
      "_blank"
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-gray-900 md:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            We would love to hear from you. Reach out via WhatsApp for the
            fastest response!
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Contact Information
            </h2>

            {/* WhatsApp - Prominent */}
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-6 flex items-center gap-4 rounded-2xl bg-green-50 p-6 transition-all hover:bg-green-100 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white">
                <MessageCircle className="h-7 w-7" />
              </div>
              <div>
                <p className="font-semibold text-green-800">
                  WhatsApp (Preferred)
                </p>
                <p className="text-green-700">
                  +{siteConfig.whatsappNumber.slice(0, 2)}{" "}
                  {siteConfig.whatsappNumber.slice(2, 7)}{" "}
                  {siteConfig.whatsappNumber.slice(7)}
                </p>
                <p className="mt-1 text-sm text-green-600">
                  Tap to chat with us instantly
                </p>
              </div>
            </a>

            {/* Other Contact Details */}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <p className="text-gray-500">
                    +{siteConfig.whatsappNumber.slice(0, 2)}{" "}
                    {siteConfig.whatsappNumber.slice(2, 7)}{" "}
                    {siteConfig.whatsappNumber.slice(7)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-gray-500">hello@glamstore.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Location</p>
                  <p className="text-gray-500">India (Online Store)</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <Clock className="h-5 w-5 text-pink-600" />
                <h3 className="font-semibold text-gray-900">Business Hours</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Saturday</span>
                  <span className="font-medium text-gray-900">
                    10:00 AM - 8:00 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium text-gray-900">
                    11:00 AM - 6:00 PM
                  </span>
                </div>
                <p className="mt-3 text-xs text-gray-400">
                  WhatsApp messages are answered within 30 minutes during
                  business hours.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Send Us a Message
              </h2>
              <p className="mb-8 text-gray-500">
                Fill out the form below and we will connect with you on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you? Ask about a product, size, delivery, or anything else..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-500 px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-green-600 hover:shadow-lg"
                >
                  <Send className="h-5 w-5" />
                  Send via WhatsApp
                </button>

                <p className="text-center text-xs text-gray-400">
                  Clicking the button will open WhatsApp with your message
                  pre-filled.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
