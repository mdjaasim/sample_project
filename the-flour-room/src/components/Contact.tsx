"use client";

import { MapPin, Phone, Clock, Send } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-gold text-[13px] tracking-[0.3em] uppercase">
            We&apos;d Love to Hear From You
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mt-4">
            Get in Touch
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          {/* Contact form */}
          <AnimatedSection>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-8"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-[12px] tracking-[0.2em] uppercase text-charcoal/50 mb-3"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full bg-transparent border-b border-charcoal/15 pb-3 text-charcoal focus:border-gold focus:outline-none transition-colors duration-300 placeholder:text-charcoal/20"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-[12px] tracking-[0.2em] uppercase text-charcoal/50 mb-3"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full bg-transparent border-b border-charcoal/15 pb-3 text-charcoal focus:border-gold focus:outline-none transition-colors duration-300 placeholder:text-charcoal/20"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-[12px] tracking-[0.2em] uppercase text-charcoal/50 mb-3"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-charcoal/15 pb-3 text-charcoal focus:border-gold focus:outline-none transition-colors duration-300 resize-none placeholder:text-charcoal/20"
                  placeholder="Tell us what you'd like..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 px-10 py-4 bg-charcoal text-cream text-[12px] tracking-[0.3em] uppercase hover:bg-brown transition-colors duration-500 group cursor-pointer"
              >
                Send Message
                <Send
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </button>
            </form>
          </AnimatedSection>

          {/* Bakery info */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-10">
              <div className="flex gap-5">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-charcoal">
                    Visit Us
                  </h4>
                  <p className="text-charcoal/50 mt-1 leading-relaxed">
                    42 Maple Street
                    <br />
                    Portland, Oregon 97201
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-charcoal">
                    Call Us
                  </h4>
                  <p className="text-charcoal/50 mt-1">(503) 555-0142</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-charcoal">
                    Hours
                  </h4>
                  <div className="text-charcoal/50 mt-1 space-y-1">
                    <p>Mon – Fri: 6:30 AM – 6:00 PM</p>
                    <p>Saturday: 7:00 AM – 5:00 PM</p>
                    <p>Sunday: 7:00 AM – 3:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="relative aspect-[16/9] bg-cream overflow-hidden mt-8">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin
                      size={32}
                      className="text-gold mx-auto mb-3"
                    />
                    <p className="text-charcoal/30 text-sm tracking-wide">
                      Interactive map
                    </p>
                    <p className="text-charcoal/20 text-xs mt-1">
                      42 Maple St, Portland, OR
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
