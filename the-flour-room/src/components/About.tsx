"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <AnimatedSection>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=800&q=80"
                alt="Baker carefully shaping artisan dough by hand"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Decorative frame offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 -z-10" />
            </div>
          </AnimatedSection>

          {/* Text content */}
          <AnimatedSection delay={0.2}>
            <div>
              <span className="text-gold text-[13px] tracking-[0.3em] uppercase">
                Our Story
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] text-charcoal mt-4 leading-[1.1]">
                Born from a love of craft
              </h2>
              <div className="w-12 h-px bg-gold mt-8 mb-8" />
              <p className="text-charcoal/60 leading-relaxed text-lg">
                Since 2019, The Flour Room has been a quiet corner of the
                neighborhood where flour meets water, and patience meets
                passion. Every loaf is shaped by hand, every pastry layered
                with intention.
              </p>
              <p className="text-charcoal/60 leading-relaxed text-lg mt-6">
                We believe in slow fermentation, seasonal ingredients, and
                the kind of baking that simply cannot be rushed. Our
                sourdough starter &mdash; lovingly named
                &ldquo;Eleanor&rdquo; &mdash; has been with us since day
                one, and she&apos;s only gotten better with age.
              </p>
              <p className="text-charcoal/60 leading-relaxed text-lg mt-6 italic">
                Step in, take a breath, and let the aroma guide you.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
