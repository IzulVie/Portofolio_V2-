/**
 * Lenis Smooth Scroll Component
 * Coordinates hardware-accelerated smooth scrolling with GSAP ScrollTrigger ticker.
 */

import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

if (typeof window !== 'undefined') {
  (window as any).gsap = gsap;
  (window as any).ScrollTrigger = ScrollTrigger;
}

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Instantiate Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });

    lenisRef.current = lenis;
    window.lenis = lenis;

    // Connect Lenis scroll events to GSAP ScrollTrigger updates
    lenis.on('scroll', ScrollTrigger.update);

    // Ensure Lenis calculates new document bounds when ScrollTrigger pins/refreshes
    const refreshCallback = () => {
      lenis.resize();
    };
    ScrollTrigger.addEventListener('refresh', refreshCallback);

    // Feed Lenis into GSAP ticker for synchronized 60fps frame updates
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Initial sync
    ScrollTrigger.refresh();

    return () => {
      window.lenis = undefined;
      ScrollTrigger.removeEventListener('refresh', refreshCallback);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <div className="smooth-scroll-container w-full min-h-screen">{children}</div>;
};

export default SmoothScroll;
