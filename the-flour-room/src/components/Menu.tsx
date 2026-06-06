"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { menuItems, categories } from "@/lib/menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-gold text-[13px] tracking-[0.3em] uppercase">
            What We Offer
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mt-4">
            Our Menu
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </AnimatedSection>

        {/* Category filter tabs */}
        <AnimatedSection
          delay={0.1}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 text-[12px] tracking-[0.2em] uppercase transition-all duration-300 border cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-charcoal text-cream border-charcoal"
                  : "bg-transparent text-charcoal/60 border-charcoal/15 hover:border-charcoal/40"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </AnimatedSection>

        {/* Menu items grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group p-8 border border-charcoal/8 hover:border-gold/40 transition-all duration-500 hover:shadow-lg hover:shadow-gold/5 bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-xl text-charcoal group-hover:text-warm-brown transition-colors duration-300">
                    {item.name}
                  </h3>
                  <span className="text-gold font-light text-lg shrink-0 tabular-nums">
                    {item.price}
                  </span>
                </div>
                <p className="mt-3 text-charcoal/45 text-sm leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-5">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-charcoal/25 border border-charcoal/8 px-3 py-1">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
