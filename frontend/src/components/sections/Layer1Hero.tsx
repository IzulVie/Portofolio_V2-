/**
 * Layer 1: Hero Section (Precision Editorial Reference Recreation)
 * Matches references/layer1-hero.png with microscopic precision:
 * - Solid bold crimson red "PORTFOLIO" in background (Z-10)
 * - Cutout portrait in center overlapping "PORTFOLIO" (Z-20)
 * - Script cursive "Hello, I'm", tall condensed white name, red role, and bio on left (Z-30)
 * - Quote star watermark badge and stacked horizontal-divider metric counters on right (Z-30)
 * - Clean editorial header (no sci-fi slashes or terminal prompts)
 * - Hardware-accelerated GSAP quickTo 60fps multi-layer mouse parallax
 */

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProfile, ProfileMetrics, defaultProfile } from '../../services/api';
import heroCutoutImg from '@/assets/hero-cutout.png';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const Layer1Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgScrollRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  const [profile, setProfile] = useState<ProfileMetrics>(defaultProfile);
  
  // Refs for numeric counters to achieve zero React re-renders during 60fps GSAP count-up
  const expRef = useRef<HTMLSpanElement>(null);
  const projectsRef = useRef<HTMLSpanElement>(null);
  const clientsRef = useRef<HTMLSpanElement>(null);

  // Load profile data from API (with fallback and auto-sync on tab focus)
  useEffect(() => {
    let isMounted = true;
    const fetchLatest = () => {
      getProfile().then((data) => {
        if (isMounted) {
          setProfile(data);
        }
      });
    };

    fetchLatest();
    window.addEventListener('focus', fetchLatest);

    return () => {
      isMounted = false;
      window.removeEventListener('focus', fetchLatest);
    };
  }, []);

  // Split name for tall stacked condensed display
  const nameParts = (profile.full_name || 'RAYHAN ADITYA').trim().split(' ');
  const firstName = nameParts[0] || 'RAYHAN';
  const lastName = nameParts.slice(1).join(' ') || 'ADITYA';

  // 1. Entrance animation & parallax scoped to desktop (>= 1024px) via gsap.matchMedia()
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-top-bar',
          { opacity: 0, y: -15 },
          { opacity: 1, y: 0, duration: 0.8 }
        )
          .fromTo(
            bgTextRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' },
            '-=0.5'
          )
          .fromTo(
            portraitRef.current,
            { scale: 0.92, opacity: 0, y: 40 },
            { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
            '-=0.9'
          )
          .fromTo(
            leftContentRef.current,
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.0 },
            '-=0.8'
          )
          .fromTo(
            rightContentRef.current,
            { x: 30, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.0 },
            '-=0.8'
          );

        // ScrollTrigger Parallax on outer wrapper (Decoupled from intro & mouse parallax)
        gsap.fromTo(
          bgScrollRef.current,
          { opacity: 1, yPercent: 0 },
          {
            opacity: 0.2,
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          portraitRef.current,
          { yPercent: 0 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // Smooth 60fps Mouse Parallax with quickTo
        const xToPortrait = gsap.quickTo(portraitRef.current, 'x', { duration: 0.9, ease: 'power3' });
        const yToPortrait = gsap.quickTo(portraitRef.current, 'y', { duration: 0.9, ease: 'power3' });

        const xToBg = gsap.quickTo(bgTextRef.current, 'x', { duration: 1.2, ease: 'power3' });
        const yToBg = gsap.quickTo(bgTextRef.current, 'y', { duration: 1.2, ease: 'power3' });

        const xToLeft = gsap.quickTo(leftContentRef.current, 'x', { duration: 1.0, ease: 'power3' });
        const yToLeft = gsap.quickTo(leftContentRef.current, 'y', { duration: 1.0, ease: 'power3' });

        const handleMouseMove = (e: MouseEvent) => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const mouseX = e.clientX - rect.left - rect.width / 2;
          const mouseY = e.clientY - rect.top - rect.height / 2;

          const normalizedX = mouseX / (rect.width / 2);
          const normalizedY = mouseY / (rect.height / 2);

          // Portrait moves with mouse
          xToPortrait(normalizedX * 18);
          yToPortrait(normalizedY * 12);

          // Background Text moves in opposite direction for maximum depth
          xToBg(-normalizedX * 28);
          yToBg(-normalizedY * 16);

          // Foreground subtle reaction
          xToLeft(-normalizedX * 10);
          yToLeft(-normalizedY * 8);
        };

        const handleMouseLeave = () => {
          xToPortrait(0);
          yToPortrait(0);
          xToBg(0);
          yToBg(0);
          xToLeft(0);
          yToLeft(0);
        };

        const container = containerRef.current;
        if (container) {
          container.addEventListener('mousemove', handleMouseMove);
          container.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
          if (container) {
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseleave', handleMouseLeave);
          }
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  // 2. High-Performance Decoupled Animated Counter Numbers (Direct DOM mutation: 0 React re-renders)
  useEffect(() => {
    const targetExp = profile.years_exp || 3;
    const targetProjects = profile.projects_completed > 0 ? profile.projects_completed : 40;
    const targetClients = profile.happy_clients > 0 ? profile.happy_clients : 20;

    const counterObj = { exp: 0, projects: 0, clients: 0 };
    const tween = gsap.to(counterObj, {
      exp: targetExp,
      projects: targetProjects,
      clients: targetClients,
      duration: 2.0,
      ease: 'power2.out',
      onUpdate: () => {
        if (expRef.current) expRef.current.textContent = `${Math.round(counterObj.exp)}+`;
        if (projectsRef.current) projectsRef.current.textContent = `${Math.round(counterObj.projects)}+`;
        if (clientsRef.current) clientsRef.current.textContent = `${Math.round(counterObj.clients)}+`;
      },
    });

    return () => {
      tween.kill();
    };
  }, [profile]);


  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full min-h-screen lg:h-screen lg:min-h-[700px] overflow-x-clip lg:overflow-hidden bg-[#0B0B0B] text-white select-none border-b border-white/5"
    >
      {/* =========================================================================
          MOBILE & TABLET LAYOUT (< 1024px): Editorial Portrait Stack
          ========================================================================= */}
      <div className="flex flex-col lg:hidden w-full bg-[#0B0B0B] px-5 pt-4 pb-6">
        {/* Baris 1: Top Header */}
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-col text-left">
            <span className="font-condensed text-[10px] leading-tight font-bold tracking-[0.18em] text-[#C4121A] uppercase">
              FULL-STACK DEV
            </span>
            <span className="font-condensed text-[10px] leading-tight font-bold tracking-[0.18em] text-[#C4121A] uppercase">
              DATA ANALYST
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] tracking-widest text-white/80 font-medium uppercase text-right shrink-0">
            <span>AVAILABLE FOR FREELANCE</span>
            <span className="text-[#C4121A] text-xs leading-none animate-pulse">✦</span>
          </div>
        </div>

        {/* Baris 2: Editorial Portrait Stack — Center */}
        <div className="relative w-full flex flex-col items-center mt-4">
          <div
            aria-hidden="true"
            className="z-0 w-full pt-2 text-center font-['Bebas_Neue',sans-serif] font-bold uppercase leading-[0.92] text-[25vw] sm:text-[19vw] tracking-[0.015em] scale-x-[1.06] scale-y-[1.15] bg-gradient-to-b from-[#E50914] via-[#94000B] to-[#3A0004] bg-clip-text text-transparent select-none whitespace-nowrap filter drop-shadow-[0_0_25px_rgba(229,9,20,0.3)] origin-center"
          >
            PORTFOLIO
          </div>

          <div className="relative z-10 w-full flex justify-center">
            <img
              src={heroCutoutImg}
              alt={profile.full_name}
              className="relative z-10 mx-auto w-[78%] max-w-[300px] -mt-[17vw] sm:-mt-[14vw] object-contain pointer-events-none select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 58%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 58%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Baris 3: Nama Menumpang di Area Kaos Hitam */}
        <div className="relative z-20 w-full max-w-[340px] mx-auto -mt-24 px-2 text-left">
          <div className="font-script text-2xl italic text-white/95 mb-0.5">
            Hello, I'm
          </div>
          <h2 className="font-condensed text-5xl sm:text-6xl font-extrabold leading-[0.88] tracking-tight uppercase text-white">
            {firstName}
            <br />
            {lastName}
          </h2>
        </div>

        {/* Baris 4 & 5: Role, Deskripsi, Status & Statistik */}
        <div className="w-full max-w-[340px] mx-auto px-2 mt-3 flex flex-col gap-2.5 text-left">
          <div className="font-condensed text-sm font-bold text-red-600 leading-tight uppercase tracking-wider">
            FULL-STACK DEV &amp;
            <br />
            DATA ANALYST
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {profile.short_bio ||
              'Lulusan S1 Sistem Informasi yang berfokus pada pengembangan aplikasi web end-to-end dan analisis data terstruktur. Menggabungkan arsitektur sistem yang skalabel dengan pengolahan data akurat untuk menghasilkan solusi digital yang berdampak.'}
          </p>

          <div className="flex items-center gap-2.5 text-[11px] tracking-[0.2em] text-zinc-400 uppercase font-mono pt-0.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 flex items-center justify-center text-[7px] text-black font-bold">
              ●
            </span>
            <span>AVAILABLE WORLDWIDE</span>
          </div>

          {/* Baris 5: Statistik 3 Kolom Rapi di Bawah */}
          <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-white/10">
            <div className="flex flex-col gap-1">
              <span className="font-condensed text-2xl font-bold text-red-600 leading-none">
                {profile.years_exp || 3}+
              </span>
              <span className="text-[9px] text-zinc-400 leading-tight uppercase font-medium">
                YEARS
                <br />
                EXPERIENCE
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-condensed text-2xl font-bold text-red-600 leading-none">
                {profile.projects_completed > 0 ? profile.projects_completed : 40}+
              </span>
              <span className="text-[9px] text-zinc-400 leading-tight uppercase font-medium">
                PROJECTS
                <br />
                COMPLETED
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-condensed text-2xl font-bold text-red-600 leading-none">
                {profile.happy_clients > 0 ? profile.happy_clients : 20}+
              </span>
              <span className="text-[9px] text-zinc-400 leading-tight uppercase font-medium">
                HAPPY
                <br />
                CLIENTS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          DESKTOP LAYOUT (>= 1024px): 100% IDENTIK DENGAN VERSI ASLI
          ========================================================================= */}
      <div className="hidden lg:block relative w-full h-full">
        {/* =========================================================================
            LAYER 1: Background Text "PORTFOLIO" (z-10, absolute)
            Skala lebar 1.38x, tinggi berakhir tepat di bawah nama putih (tidak menabrak role merah)
            ========================================================================= */}
        <div
          ref={bgScrollRef}
          className="absolute inset-x-0 top-[3.5vh] md:top-[4vh] w-full flex justify-center pointer-events-none z-10 select-none"
        >
          <div ref={bgTextRef} className="w-full flex justify-center items-start will-change-transform">
            <h1
              className="font-['Bebas_Neue',sans-serif] text-[21vw] sm:text-[21.5vw] md:text-[21.8vw] lg:text-[22vw] leading-none tracking-[-0.025em] uppercase bg-gradient-to-b from-[#E50914] via-[#94000B] to-[#3A0004] bg-clip-text text-transparent font-normal select-none whitespace-nowrap text-center filter drop-shadow-[0_0_35px_rgba(229,9,20,0.3)] origin-top pt-1"
              style={{
                transform: 'scale(1.38) scaleY(1.18)',
                transformOrigin: 'top center',
              }}
            >
              PORTFOLIO
            </h1>
          </div>
        </div>

        {/* =========================================================================
            LAYER 2: Foto Subjek Cutout (z-20, absolute bottom-0)
            Menimpa bagian tengah huruf "PORTFOLIO"
            ========================================================================= */}
        <div
          ref={portraitRef}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 flex items-end justify-center pointer-events-none w-full max-w-[340px] sm:max-w-[420px] md:max-w-[500px] lg:max-w-[580px] xl:max-w-[640px] h-[72vh] sm:h-[78vh] md:h-[84vh] lg:h-[88vh]"
        >
          <img
            src={heroCutoutImg}
            alt={profile.full_name}
            className="w-full h-full object-contain object-bottom select-none pointer-events-none drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
          />
          {/* Soft bottom blend to black */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0B0B0B] to-transparent pointer-events-none" />
        </div>

      {/* =========================================================================
          LAYER 3: Konten Teks & Navigasi (z-30, relative w-full h-full px-6 sm:px-10 md:px-14 lg:px-16 pt-3 sm:pt-4 md:pt-5 pb-6 sm:pb-8 md:pb-10 flex flex-col justify-between)
          ========================================================================= */}
      <div className="relative z-30 w-full h-full flex flex-col justify-between px-6 sm:px-10 md:px-14 lg:px-16 pt-3 sm:pt-4 md:pt-5 pb-6 sm:pb-8 md:pb-10 pointer-events-none">
        {/* Top Header / Status Bar */}
        <div className="hero-top-bar w-full flex items-center justify-between pointer-events-auto">
          {/* Top Left: Role / Creator Title */}
          <div className="flex flex-col text-left">
            <span className="font-condensed text-xs sm:text-sm tracking-[0.2em] text-[#C4121A] font-bold leading-tight uppercase">
              FULL-STACK DEV
            </span>
            <span className="font-condensed text-xs sm:text-sm tracking-[0.2em] text-[#C4121A] font-bold leading-tight uppercase">
              DATA ANALYST
            </span>
          </div>

          {/* Top Right: Status Badge */}
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans tracking-[0.18em] text-white/80 font-medium uppercase">
            <span>AVAILABLE FOR FREELANCE</span>
            <span className="text-[#C4121A] text-sm leading-none animate-pulse">✦</span>
          </div>
        </div>

        {/* Floating Quote Badge (Visible on desktop) */}
        <div className="hidden lg:flex items-center gap-3 absolute top-[44%] right-8 sm:right-12 xl:right-16 -translate-y-1/2 pointer-events-auto">
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#C4121A] bg-black/40 backdrop-blur-sm shadow-[0_0_20px_rgba(196,18,26,0.35)]">
            <span className="text-sm">✦</span>
          </div>
          <p className="text-[11px] text-white/80 max-w-[130px] leading-snug font-sans">
            Turning ideas into powerful digital experiences.
          </p>
        </div>

        {/* Bottom Content Row: Left Identity & Right Metrics */}
        <div className="w-full flex flex-col md:flex-row items-end justify-between pointer-events-none pb-1 sm:pb-2 mt-auto">
          {/* Sisi Kiri: Greeting, Big Name, Role, Bio, Worldwide Pill */}
          <div
            ref={leftContentRef}
            className="text-left max-w-sm sm:max-w-md pointer-events-auto mb-3 md:mb-0"
          >
            {/* Cursive / Script Greeting */}
            <div className="font-script text-3xl sm:text-4xl md:text-5xl text-white/95 -rotate-3 origin-left tracking-wide mb-1">
              Hello, I'm
            </div>

            {/* Big Stacked Tall Condensed Name */}
            <h2 className="font-condensed text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.2rem] text-white font-extrabold tracking-tight leading-[0.84] uppercase">
              {firstName}
              <br />
              {lastName}
            </h2>

            {/* Red Role Title - Diturunkan agar bersih di atas background hitam */}
            <div className="font-condensed text-base sm:text-lg md:text-xl text-[#C4121A] font-bold tracking-wider uppercase mt-5 sm:mt-6 mb-2 leading-tight">
              FULL-STACK DEV &amp;
              <br />
              DATA ANALYST
            </div>

            {/* Bio Description */}
            <p className="text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed max-w-[280px] sm:max-w-[320px]">
              {profile.short_bio ||
                'Lulusan S1 Sistem Informasi yang berfokus pada pengembangan aplikasi web end-to-end dan analisis data terstruktur. Menggabungkan arsitektur sistem yang skalabel dengan pengolahan data akurat untuk menghasilkan solusi digital yang berdampak.'}
            </p>

            {/* Available Worldwide Micro Badge */}
            <div className="flex items-center gap-2 mt-5 text-[10px] sm:text-[11px] font-mono tracking-widest text-[#71717A] uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C4121A] flex items-center justify-center text-[7px] text-black font-bold">
                ●
              </span>
              <span>AVAILABLE WORLDWIDE</span>
            </div>
          </div>

          {/* Sisi Kanan Bawah: Kolom Statistik Metrik */}
          <div
            ref={rightContentRef}
            className="flex flex-col gap-0 w-full sm:w-auto text-left pointer-events-auto"
          >
            {/* Row 1: Years Experience */}
            <div className="flex items-center gap-4 py-2.5 sm:py-3 border-b border-white/10">
              <span
                ref={expRef}
                className="font-condensed font-extrabold text-4xl sm:text-5xl text-[#C4121A] leading-none min-w-[65px] sm:min-w-[75px]"
              >
                {profile.years_exp || 3}+
              </span>
              <div className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-wider text-white/70 leading-tight">
                YEARS
                <br />
                EXPERIENCE
              </div>
            </div>

            {/* Row 2: Projects Completed */}
            <div className="flex items-center gap-4 py-2.5 sm:py-3 border-b border-white/10">
              <span
                ref={projectsRef}
                className="font-condensed font-extrabold text-4xl sm:text-5xl text-[#C4121A] leading-none min-w-[65px] sm:min-w-[75px]"
              >
                {profile.projects_completed > 0 ? profile.projects_completed : 40}+
              </span>
              <div className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-wider text-white/70 leading-tight">
                PROJECTS
                <br />
                COMPLETED
              </div>
            </div>

            {/* Row 3: Happy Clients */}
            <div className="flex items-center gap-4 py-2.5 sm:py-3">
              <span
                ref={clientsRef}
                className="font-condensed font-extrabold text-4xl sm:text-5xl text-[#C4121A] leading-none min-w-[65px] sm:min-w-[75px]"
              >
                {profile.happy_clients > 0 ? profile.happy_clients : 20}+
              </span>
              <div className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-wider text-white/70 leading-tight">
                HAPPY
                <br />
                CLIENTS
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Layer1Hero;
