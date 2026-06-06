"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream">
      {/* Background image with warm overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-cream/75" />
        {/* Grain noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6">
        {/* Decorative gold line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-16 h-px bg-gold mx-auto mb-8"
        />

        {/* Bakery name — oversized serif */}
        <div className="overflow-hidden">
          <motion.h1
            className="font-serif text-[3.5rem] sm:text-7xl md:text-8xl lg:text-9xl text-charcoal leading-[0.9] tracking-tight"
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            The Flour
          </motion.h1>
        </div>
        <div className="overflow-hidden mt-1">
          <motion.h1
            className="font-serif text-[3.5rem] sm:text-7xl md:text-8xl lg:text-9xl text-charcoal leading-[0.9] tracking-tight italic"
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              delay: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            Room
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 text-base sm:text-lg text-charcoal/50 tracking-[0.25em] uppercase font-light"
        >
          Baked with patience &middot; Crafted with love
        </motion.p>

        {/* CTA button */}
        <motion.a
          href="#menu"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="inline-block mt-12 px-10 py-4 border border-charcoal/20 text-[13px] tracking-[0.3em] uppercase text-charcoal hover:bg-charcoal hover:text-cream transition-all duration-500 group"
        >
          <span className="relative">
            Explore Our Menu
            <span className="absolute -bottom-px left-0 w-0 h-px bg-cream group-hover:w-full transition-all duration-500" />
          </span>
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-charcoal/30" size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
