/**
 * Main Portfolio Home View
 * Features the clean editorial Hero Section with smooth scroll.
 */

import React, { useState, useEffect } from 'react';
import { Layer1Hero } from '../components/sections/Layer1Hero';
import { Layer2Projects } from '../components/sections/Layer2Projects';
import { Layer3About } from '../components/sections/Layer3About';
import { Layer4Footer } from '../components/sections/Layer4Footer';
import { Sparkles, Terminal } from 'lucide-react';

export const Home: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative w-full bg-[#070708] min-h-screen text-white overflow-x-clip">
      {/* Floating Clean Navigation Bar (reveals smoothly on scroll to preserve clean hero top bar) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-[#070708]/90 backdrop-blur-md border-b border-white/5 transition-all duration-500 ${
          scrolled
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        {/* Brand Monogram */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-md bg-[#C4121A] flex items-center justify-center font-condensed font-black text-white text-base shadow-glow-red">
            Z
          </div>
          <span className="font-condensed font-bold text-lg tracking-wider text-white group-hover:text-accent-bright transition-colors uppercase">
            ZULFIKAR<span className="text-[#C4121A]">.</span>
          </span>
        </a>

        {/* Clean Editorial Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-sans uppercase tracking-widest text-text-muted">
          <a href="#hero" className="text-white hover:text-accent-bright transition-colors font-medium">
            HERO
          </a>
          <a href="#projects" className="hover:text-accent-bright transition-colors font-medium">
            PROJECTS
          </a>
          <a href="#about" className="hover:text-accent-bright transition-colors font-medium">
            ABOUT
          </a>
          <a href="#contact" className="hover:text-accent-bright transition-colors font-medium">
            CONTACT
          </a>
        </nav>

        {/* CTA & Admin Portal */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#C4121A] hover:bg-accent-bright text-white shadow-glow-red transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>LET'S TALK</span>
          </a>
          <a
            href="/admin/login"
            className="p-1.5 text-text-muted hover:text-white transition-colors"
            title="Admin CMS Portal"
          >
            <Terminal className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* Layer 1: Hero Section */}
      <Layer1Hero />

      {/* Layer 2: Featured Projects (Radial Arc Carousel Deck) */}
      <Layer2Projects />

      {/* Layer 3: About, Narrative Bio & Interactive Experience Timeline */}
      <Layer3About />

      {/* Layer 4: Call to Action, Direct Contact Form & Footer */}
      <Layer4Footer />
    </main>
  );
};

export default Home;
