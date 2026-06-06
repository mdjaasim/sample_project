"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const images = [
  {
    src: "https://images.unsplash.com/photo-1549931319-a545753467c8?w=800&q=80",
    alt: "Golden sourdough loaves fresh from the oven",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&q=80",
    alt: "Flaky butter croissants on a cooling rack",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1486427944781-dbf45f4823fe?w=600&q=80",
    alt: "Assorted pastries and cookies on display",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    alt: "A warm latte alongside a fresh pastry",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=600&q=80",
    alt: "Shelves of freshly baked artisan breads",
    span: "md:col-span-2",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-gold text-[13px] tracking-[0.3em] uppercase">
            A Visual Taste
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mt-4">
            Gallery
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </AnimatedSection>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {images.map((img, i) => (
            <AnimatedSection
              key={i}
              delay={i * 0.1}
              className={`relative overflow-hidden group cursor-pointer ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-500" />
              {/* Hover text */}
              <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-white text-sm tracking-wide font-light">
                  {img.alt}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
