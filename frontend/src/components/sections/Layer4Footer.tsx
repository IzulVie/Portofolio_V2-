/**
 * Layer 4: Call to Action & Footer Component
 * Dark Editorial Minimalist Aesthetic
 * 
 * Reference: references/layer4-cta-footer.png
 * 
 * Features:
 * 1. High-Impact CTA Banner:
 *    - Left: "LET'S CREATE SOMETHING EXTRAORDINARY."
 *    - Right: Invitation copy + Magnetic "GET IN TOUCH ↗" button
 * 2. Clean 4-Column Editorial Footer:
 *    - Col 1: Identity, short bio, social icons
 *    - Col 2: Navigation links
 *    - Col 3: Services & core competencies
 *    - Col 4: Contact details & copyright
 */

import React from 'react';
import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Instagram,
  ChevronUp,
} from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';

export const Layer4Footer: React.FC = () => {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#070708] text-white pt-20 md:pt-28 pb-12 px-6 sm:px-10 md:px-16 border-t border-white/5 select-none overflow-hidden"
    >
      {/* Background Subtle Ambient Aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[1000px] h-72 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.12),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* =========================================================================
            SECTION A: High-Impact Editorial CTA (Reference: layer4-cta-footer.png)
            ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-20 md:pb-24 border-b border-white/10">
          {/* Left: Giant Display Headline */}
          <div className="text-left max-w-2xl">
            <h2 className="font-condensed text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-black uppercase tracking-tight text-white leading-[0.95]">
              LET'S CREATE SOMETHING{' '}
              <span className="text-[#E50914] block mt-1">
                EXTRAORDINARY.
              </span>
            </h2>
          </div>

          {/* Right: Pitch & Magnetic Button */}
          <div className="text-left lg:text-left space-y-6 max-w-md">
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-sans">
              Have a project in mind or just want to say hello? I'd love to hear from you.
            </p>

            <div>
              <Magnetic strength={0.35}>
                <a
                  href="mailto:contact.zulfikar@gmail.com"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black hover:bg-[#E50914] hover:text-white font-condensed font-bold text-lg tracking-wider uppercase transition-all duration-300 shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_10px_30px_rgba(229,9,20,0.4)]"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION B: 4-Column Editorial Footer Grid (Reference: layer4-cta-footer.png)
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pt-16 pb-12 text-left">
          {/* Column 1: Identity & Bio (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <h3 className="font-condensed text-2xl font-bold uppercase tracking-wider text-white">
                MUHAMMAD ZULFIKAR
              </h3>
              <span className="w-2 h-2 rounded-full bg-[#E50914]" />
            </div>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-sans max-w-sm">
              Creative Developer crafting clean architectures, intuitive interfaces, and digital experiences that make an impact.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white text-white/70 flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white text-white/70 flex items-center justify-center transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white text-white/70 flex items-center justify-center transition-all duration-300"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact.zulfikar@gmail.com"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white text-white/70 flex items-center justify-center transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/40 block">
              NAVIGATION
            </span>
            <ul className="space-y-2 text-xs sm:text-sm font-sans text-white/70">
              <li>
                <a href="#hero" className="hover:text-[#E50914] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#E50914] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E50914] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E50914] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/40 block">
              SERVICES
            </span>
            <ul className="space-y-2 text-xs sm:text-sm font-sans text-white/70">
              <li className="hover:text-white transition-colors">
                Full-Stack Development
              </li>
              <li className="hover:text-white transition-colors">
                UI/UX &amp; Design Systems
              </li>
              <li className="hover:text-white transition-colors">
                REST API &amp; Database Architecture
              </li>
              <li className="hover:text-white transition-colors">
                Modern Web Engineering
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/40 block">
              CONTACT
            </span>
            <div className="space-y-2 text-xs sm:text-sm font-sans text-white/70">
              <div>
                <a
                  href="mailto:contact.zulfikar@gmail.com"
                  className="hover:text-[#E50914] transition-colors break-all"
                >
                  contact.zulfikar@gmail.com
                </a>
              </div>
              <p className="text-white/50">
                Jakarta, Indonesia (GMT+7)
              </p>
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            BOTTOM SUB-BAR: Copyright & Back to Top
            ========================================================================= */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div>
            © 2026 Muhammad Zulfikar. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="flex items-center gap-1.5 text-white/40 hover:text-white transition-colors group cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#E50914] group-hover:bg-[#E50914] group-hover:text-white transition-all">
              <ChevronUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Layer4Footer;
