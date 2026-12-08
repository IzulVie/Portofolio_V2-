/**
 * Magnetic UI Wrapper Component
 * Provides organic magnetic cursor attraction using GSAP quickTo physics.
 */

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface MagneticProps {
  children: React.ReactElement;
  strength?: number; // Distance multiplier (default 0.35)
}

export const Magnetic: React.FC<MagneticProps> = ({ children, strength = 0.35 }) => {
  const magneticRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      if (!magneticRef.current) return;

      xTo.current = gsap.quickTo(magneticRef.current, 'x', {
        duration: 0.6,
        ease: 'power3.out',
      });
      yTo.current = gsap.quickTo(magneticRef.current, 'y', {
        duration: 0.6,
        ease: 'power3.out',
      });
    },
    { scope: magneticRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magneticRef.current || !xTo.current || !yTo.current) return;
    const { clientX, clientY } = e;
    const rect = magneticRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (clientX - centerX) * strength;
    const deltaY = (clientY - centerY) * strength;

    xTo.current(deltaX);
    yTo.current(deltaY);
  };

  const handleMouseLeave = () => {
    if (!magneticRef.current) return;
    gsap.to(magneticRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  return (
    <div
      ref={magneticRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block will-change-transform"
    >
      {children}
    </div>
  );
};

export default Magnetic;
