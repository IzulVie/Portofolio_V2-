/**
 * Layer 3: About & Experience Timeline Component
 * Dark Editorial Minimalist Aesthetic
 * 
 * Features:
 * 1. Split Layout Editorial:
 *    - Left: Out-of-frame portrait photo (subject breaking out of top container boundary)
 *    - Right: Character-rich narrative bio & 3 engineering pillars
 * 2. Interactive Experience Timeline:
 *    - Table layout for Education & Internship history (GET /api/experiences)
 *    - Floating Cursor Preview that follows mouse pointer with smooth GSAP quickTo
 * 3. Minimal Tech Stack Grid:
 *    - Monochrome layout with hover accent red (GET /api/tech-stacks)
 */

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  GraduationCap,
  Briefcase,
  Award,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import {
  getExperiences,
  Experience,
  defaultExperiences,
} from '../../services/api';
import heroCutoutImg from '@/assets/hero-cutout.png';

gsap.registerPlugin(useGSAP);

interface SkillItem {
  name: string;
  category: string;
  iconUrl: string;
}

const SKILL_ITEMS: SkillItem[] = [
  { name: 'HTML5', category: 'Frontend', iconUrl: '/icons/html5.svg' },
  { name: 'CSS3', category: 'Frontend', iconUrl: '/icons/css3.svg' },
  { name: 'JAVASCRIPT', category: 'Language', iconUrl: '/icons/javascript.svg' },
  { name: 'TYPESCRIPT', category: 'Language', iconUrl: '/icons/typescript.svg' },
  { name: 'PHP', category: 'Backend', iconUrl: '/icons/php.svg' },
  { name: 'LARAVEL', category: 'Backend', iconUrl: '/icons/laravel.svg' },
  { name: 'REACT', category: 'Frontend', iconUrl: '/icons/react.svg' },
  { name: 'NEXT.JS', category: 'Frontend', iconUrl: '/icons/nextjs.svg' },
  { name: 'TAILWIND', category: 'Frontend', iconUrl: '/icons/tailwind.svg' },
  { name: 'NODE.JS', category: 'Backend', iconUrl: '/icons/nodejs.svg' },
  { name: 'EXPRESS', category: 'Backend', iconUrl: '/icons/express.svg' },
  { name: 'MYSQL', category: 'Database', iconUrl: '/icons/mysql.svg' },
  { name: 'FIGMA', category: 'UI/UX', iconUrl: '/icons/figma.svg' },
  { name: 'GIT', category: 'Tools', iconUrl: '/icons/git.svg' },
  { name: 'POSTMAN', category: 'Tools', iconUrl: '/icons/postman.svg' },
];

export const Layer3About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const cursorPreviewRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  const [experiences, setExperiences] = useState<Experience[]>(defaultExperiences);
  const [activeExpHover, setActiveExpHover] = useState<Experience | null>(null);

  // Fetch experiences from backend API with fallback and auto-sync on focus
  useEffect(() => {
    let isMounted = true;
    const fetchLatest = () => {
      getExperiences().then((expData) => {
        if (isMounted && expData && expData.length > 0) {
          setExperiences(expData);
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

  // Set up GSAP quickTo for smooth 60fps cursor follower
  useGSAP(
    () => {
      if (!cursorPreviewRef.current) return;

      xTo.current = gsap.quickTo(cursorPreviewRef.current, 'x', {
        duration: 0.35,
        ease: 'power3.out',
      });
      yTo.current = gsap.quickTo(cursorPreviewRef.current, 'y', {
        duration: 0.35,
        ease: 'power3.out',
      });
    },
    { scope: containerRef }
  );

  const handleTimelineMouseMove = (e: React.MouseEvent) => {
    if (xTo.current && yTo.current) {
      xTo.current(e.clientX + 24);
      yTo.current(e.clientY - 90);
    }
  };

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative w-full bg-[#070708] text-white pt-20 sm:pt-24 md:pt-24 pb-20 md:pb-28 px-6 sm:px-10 md:px-16 border-b border-white/5 select-none overflow-hidden scroll-mt-0"
    >
      {/* Background Subtle Ambient Light */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[radial-gradient(circle,rgba(229,9,20,0.08),transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-[radial-gradient(circle,rgba(229,9,20,0.08),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        {/* =========================================================================
            SUB-SECTION A: Split Layout Editorial (Out-of-Frame Portrait & Narrative Bio)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2 pb-16 sm:pb-20 border-b border-white/10">
          {/* Left Column: Out-of-Frame Portrait Card (lg:col-span-5) */}
          <div className="lg:col-span-5 w-full flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[340px] sm:max-w-[370px] pt-10 sm:pt-12">
              {/* Outer Container with overflow-visible to let head break out of top frame */}
              <div className="relative w-full h-[390px] sm:h-[420px] rounded-3xl bg-[#0C0C10] border border-white/10 overflow-visible shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col justify-end p-5 sm:p-6 group">
                {/* Background Ambient Glow inside frame */}
                <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_bottom,rgba(229,9,20,0.2),transparent_75%)] pointer-events-none" />
                <div className="absolute top-4 left-5 text-[10px] font-mono text-white/30 tracking-widest uppercase">
                  PORTRAIT // 2026
                </div>

                {/* The Out-of-Frame Cutout Image */}
                <div className="absolute -top-10 sm:-top-12 left-1/2 -translate-x-1/2 w-[300px] sm:w-[340px] pointer-events-none select-none z-20">
                  <img
                    src={heroCutoutImg}
                    alt="Muhammad Zulfikar Out-of-frame Portrait"
                    className="w-full h-auto object-contain object-bottom filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Bottom Frame Content & Credential Plaque */}
                <div className="relative z-30 pt-5 border-t border-white/10 bg-[#0C0C10]/90 backdrop-blur-md -mx-5 -mb-5 sm:-mx-6 sm:-mb-6 p-5 sm:p-6 rounded-b-3xl text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-condensed text-xl sm:text-2xl font-bold uppercase text-white tracking-wide">
                        MUHAMMAD ZULFIKAR
                      </h4>
                      <p className="text-xs text-[#E50914] font-mono mt-0.5 tracking-wider uppercase">
                        S1 SISTEM INFORMASI (S.KOM) • FULL-STACK DEV &amp; DATA ANALYST
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                      <span className="text-[10px] font-mono text-emerald-400 uppercase hidden sm:inline">ONLINE</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/50 font-mono">
                    <span>INDONESIA (GMT+7)</span>
                    <span className="text-white/80">AVAILABLE FOR WORK</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Character-Rich Narrative Bio (lg:col-span-7) */}
          <div className="lg:col-span-7 text-left space-y-5 lg:space-y-6 flex flex-col justify-center">
            {/* Header Badge */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#E50914] font-mono font-medium">
                  ABOUT &amp; PHILOSOPHY
                </span>
              </div>
              <h2 className="font-condensed text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase text-white tracking-tight leading-[1.12]">
                REKAYASA SISTEM DENGAN KETELITIAN ARSITEKTUR,{' '}
                <span className="text-[#E50914]">DIHIDUPKAN LEWAT ESTETIKA KINESTETIK.</span>
              </h2>
            </div>

            {/* Narrative Body Copy */}
            <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed font-sans">
              <p>
                Sebagai lulusan S1 Sistem Informasi yang berfokus pada pengembangan aplikasi web end-to-end dan analisis data terstruktur, saya memandang pengembangan perangkat lunak bukan sekadar merangkai kode fungsional, melainkan membangun sistem yang terukur, efisien, dan berbasis data.
              </p>
              <p>
                Fokus utama saya bertumpu pada konvergensi harmonis antara kehandalan arsitektur backend—mulai dari skema database relasional terindeks, pipeline RESTful API yang efisien, hingga otentikasi aman—dengan keahlian frontend modern yang halus dan responsif di bawah kendali animasi GSAP dan interaktivitas tingkat lanjut.
              </p>
            </div>

            {/* Quick Editorial Credentials Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-5 border-t border-white/10">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono uppercase text-[#E50914] tracking-wider block">
                  FOCUS AREA
                </span>
                <span className="text-sm font-semibold text-white mt-1 block">
                  Full-Stack &amp; UI/UX
                </span>
                <span className="text-[11px] text-white/40 block mt-0.5">
                  Web Architecture &amp; Motion
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] font-mono uppercase text-[#E50914] tracking-wider block">
                  ACADEMIC
                </span>
                <span className="text-sm font-semibold text-white mt-1 block">
                  S1 Sistem Informasi (S.Kom)
                </span>
                <span className="text-[11px] text-white/40 block mt-0.5">
                  IPK 3.69 • Information Systems
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 col-span-2 sm:col-span-1">
                <span className="text-[10px] font-mono uppercase text-[#E50914] tracking-wider block">
                  AVAILABILITY
                </span>
                <span className="text-sm font-semibold text-white mt-1 block">
                  Indonesia (GMT+7)
                </span>
                <span className="text-[11px] text-emerald-400 block mt-0.5">
                  ● Ready for New Roles
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SUB-SECTION B: Interactive Experience Timeline with Floating Cursor Preview
            ========================================================================= */}
        <div
          className="pt-20 pb-20 border-b border-white/10 text-left relative"
          onMouseMove={handleTimelineMouseMove}
        >
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#E50914] font-semibold">
                TIMELINE &amp; JOURNEY
              </span>
              <h3 className="font-condensed text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-white mt-1">
                EDUCATION &amp; INTERNSHIP TRACK
              </h3>
            </div>
            <p className="text-xs font-mono text-white/40 max-w-xs">
              Sorot baris untuk memunculkan cuplikan sertifikasi dan lingkungan kerja interaktif.
            </p>
          </div>

          {/* Minimalist Table Rows */}
          <div className="divide-y divide-white/10 border-t border-white/10">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                onMouseEnter={() => setActiveExpHover(exp)}
                onMouseLeave={() => setActiveExpHover(null)}
                className="group relative py-7 sm:py-8 px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 hover:bg-white/[0.02] cursor-pointer"
              >
                {/* Left: Period & Type Pill */}
                <div className="w-full md:w-1/4 flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-2">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#E50914] group-hover:border-[#E50914]/40 transition-colors">
                    {exp.type === 'education' ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : exp.type === 'certification' ? (
                      <Award className="w-4 h-4" />
                    ) : (
                      <Briefcase className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-white/50 block tracking-wider">
                      {exp.period}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/70">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Center: Title & Description */}
                <div className="w-full md:w-2/4 transition-transform duration-300 group-hover:translate-x-2">
                  <h4 className="font-condensed text-xl sm:text-2xl font-bold uppercase text-white group-hover:text-[#E50914] transition-colors leading-tight">
                    {exp.title}
                  </h4>
                  <p className="text-xs text-white/60 mt-1 line-clamp-2 leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Right: Institution & Arrow */}
                <div className="w-full md:w-1/4 flex items-center justify-between md:justify-end gap-3 text-right transition-transform duration-300 group-hover:translate-x-2">
                  <span className="text-xs sm:text-sm font-sans font-medium text-white/80 group-hover:text-white transition-colors">
                    {exp.institution}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white group-hover:border-[#E50914] group-hover:bg-[#E50914] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Cursor Preview Thumbnail (Fixed Follower via GSAP quickTo) */}
          <div
            ref={cursorPreviewRef}
            className={`fixed top-0 left-0 pointer-events-none z-50 w-64 rounded-2xl bg-[#121218]/95 backdrop-blur-xl border border-[#E50914]/40 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(229,9,20,0.3)] transition-opacity duration-200 ${
              activeExpHover ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
            }`}
          >
            {activeExpHover && (
              <div className="space-y-2.5 text-left">
                {/* Visual Thumbnail Header */}
                <div className="h-28 w-full rounded-xl overflow-hidden bg-black/80 border border-white/10 relative flex flex-col justify-between p-3">
                  {activeExpHover.preview_image_url &&
                    !activeExpHover.preview_image_url.includes('edu-campus.webp') &&
                    !activeExpHover.preview_image_url.includes('intern-bpkd.webp') &&
                    !activeExpHover.preview_image_url.includes('cert-bnsp.webp') && (
                      <img
                        src={activeExpHover.preview_image_url}
                        alt={activeExpHover.title}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />
                    )}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#E50914]/30 via-black/40 to-black/70 pointer-events-none" />
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/90">
                    <span className="px-2 py-0.5 rounded bg-black/60 border border-white/20 uppercase backdrop-blur-md">
                      VERIFIED TRACK
                    </span>
                    <span className="text-[#E50914] font-bold drop-shadow-md">
                      {activeExpHover.period || '2022 — 2026'}
                    </span>
                  </div>
                  <div className="relative z-10">
                    <div className="text-xs font-condensed font-bold text-white uppercase tracking-wider drop-shadow-md">
                      {activeExpHover.institution}
                    </div>
                  </div>
                </div>

                {/* Quick Specimen Meta */}
                <div className="px-1">
                  <div className="text-xs font-condensed font-bold text-white uppercase">
                    {activeExpHover.title}
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Dokumen Terakreditasi &amp; Valid</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* =========================================================================
            SUB-SECTION C: Tools & Stack Infinite Looping Marquee
            (Reference: references/layer3-stack-grid.png)
            ========================================================================= */}
        <div className="pt-20 pb-4 text-left">
          {/* Section Header */}
          <div className="mb-8">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E50914] font-semibold">
              ARSENAL &amp; CAPABILITIES
            </span>
            <h3 className="font-condensed text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-white mt-1">
              TOOLS &amp; STACK
            </h3>
          </div>

          {/* Marquee Carousel Track with Edge Fades */}
          <div className="relative w-full overflow-hidden py-4 -mx-6 sm:-mx-10 md:-mx-16 px-6 sm:px-10 md:px-16">
            {/* Left Edge Gradient Fade */}
            <div className="absolute top-0 left-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-[#070708] via-[#070708]/80 to-transparent z-10 pointer-events-none" />

            {/* Right Edge Gradient Fade */}
            <div className="absolute top-0 right-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-[#070708] via-[#070708]/80 to-transparent z-10 pointer-events-none" />

            {/* Continuous Looping Track (Right to Left) */}
            <div className="animate-marquee-left flex gap-4 sm:gap-5 py-2">
              {[...SKILL_ITEMS, ...SKILL_ITEMS].map((skill, idx) => (
                <div
                  key={`${skill.name}-${idx}`}
                  className="group relative w-28 h-28 sm:w-32 sm:h-32 min-w-[112px] sm:min-w-[128px] rounded-2xl bg-[#0D0D14] border border-white/10 hover:border-[#E50914]/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_28px_rgba(0,0,0,0.85),0_0_20px_rgba(229,9,20,0.2)] flex flex-col items-center justify-center p-3 select-none cursor-pointer"
                >
                  {/* Subtle Glow on Hover */}
                  <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.18),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Official Tech Logo */}
                  <div className="relative z-10 w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <img
                      src={skill.iconUrl}
                      alt={skill.name}
                      className="w-full h-full object-contain filter drop-shadow-sm select-none pointer-events-none"
                      loading="lazy"
                    />
                  </div>

                  {/* Tech Name */}
                  <span className="relative z-10 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-white/80 group-hover:text-white mt-2.5 transition-colors">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Layer3About;
