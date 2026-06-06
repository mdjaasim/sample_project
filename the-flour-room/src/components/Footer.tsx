"use client";

import { ArrowUp } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal text-cream/60 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-cream mb-4">
              The Flour Room
            </h3>
            <p className="text-sm leading-relaxed max-w-xs">
              Artisan bakery &amp; café, serving handcrafted bread and
              pastries daily since 2019.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col items-start md:items-center">
            <h4 className="text-[12px] tracking-[0.3em] uppercase text-cream/40 mb-6">
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {["About", "Menu", "Gallery", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm hover:text-cream transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social & back to top */}
          <div className="flex flex-col items-start md:items-end">
            <h4 className="text-[12px] tracking-[0.3em] uppercase text-cream/40 mb-6">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-8">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 border border-cream/15 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 border border-cream/15 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
              >
                <FacebookIcon />
              </a>
            </div>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 border border-cream/15 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/30">
          <p>&copy; 2026 The Flour Room. All rights reserved.</p>
          <p>Crafted with care in Portland, Oregon</p>
        </div>
      </div>
    </footer>
  );
}
