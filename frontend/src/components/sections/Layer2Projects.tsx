/**
 * Layer 2: Featured Projects Component
 * Dark Editorial Aesthetic with Natural Radial Fan-Out Deck (5 Core Projects)
 * Pinned via GSAP ScrollTrigger and Morphing Project Detail Modal via Framer Motion.
 */

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Code2,
} from 'lucide-react';
import { getProjects, Project, defaultProjects } from '../../services/api';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const DUMMY_SEED_IMAGES = new Set([
  '/uploads/projects/aetheria-preview.webp',
  '/uploads/projects/nexus-flow-preview.webp',
  '/uploads/projects/kroma-design-preview.webp',
  '/uploads/projects/omnipay-preview.webp',
  '/uploads/projects/vanguard-preview.webp',
]);

/**
 * Clean Dark Editorial Project Mockup Window
 * Displays the real uploaded project cover image if present;
 * otherwise gracefully falls back to the clean procedural SVG/CSS mockup.
 */
const ProjectMockupVisual: React.FC<{ project: Project; isHovered?: boolean }> = ({
  project,
  isHovered = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const pId = project.id;

  useEffect(() => {
    setImgFailed(false);
  }, [project.image_url]);

  const hasCustomImage = Boolean(
    project.image_url &&
    !DUMMY_SEED_IMAGES.has(project.image_url) &&
    !imgFailed
  );

  if (hasCustomImage) {
    return (
      <div className="relative w-full h-full bg-[#0A0A0E] rounded-xl border border-white/10 overflow-hidden flex flex-col select-none group/mockup">
        {/* Top Window Header */}
        <div className="h-7 px-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-sans text-white/40 tracking-wider truncate max-w-[160px]">
            {project.slug ? `${project.slug}.app` : 'preview.app'}
          </span>
          <div className="w-8" />
        </div>

        {/* Real Uploaded Project Cover */}
        <div className="relative flex-1 w-full h-full overflow-hidden bg-black/40">
          <img
            src={project.image_url}
            alt={project.title}
            onError={() => setImgFailed(true)}
            className={`w-full h-full object-cover object-top transition-transform duration-500 ${
              isHovered ? 'scale-105' : 'scale-100'
            }`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    );
  }

  // 1. Aetheria Interactive Studio (Creative 3D & Web Experience)
  if (pId === 1) {
    return (
      <div className="relative w-full h-full bg-[#0A0A0E] rounded-xl border border-white/10 overflow-hidden flex flex-col select-none">
        <div className="h-7 px-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-sans text-white/40 tracking-wider">aetheria.studio</span>
          <div className="w-8" />
        </div>
        <div className="relative flex-1 p-4 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.18),transparent_70%)]" />
          <div className="relative z-10 text-left">
            <span className="text-[10px] font-medium tracking-widest text-[#E50914] uppercase">
              CREATIVE STUDIO
            </span>
            <h4 className="text-base font-serif italic text-white/90 mt-0.5">
              Spatial Digital Experiences
            </h4>
          </div>
          <div className="relative z-10 my-auto flex items-center justify-center">
            <div className="relative w-24 h-24 rounded-full border border-white/15 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-[#E50914]/40 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E50914] to-[#800000] shadow-[0_0_20px_rgba(229,9,20,0.5)]" />
              </div>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between text-[10px] text-white/40 border-t border-white/5 pt-2">
            <span>WEBGL / THREE.JS</span>
            <span>INTERACTIVE STAGE</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Nexus Flow Agentic OS (Full-Stack SaaS Platform)
  if (pId === 2) {
    return (
      <div className="relative w-full h-full bg-[#0A0A0E] rounded-xl border border-white/10 overflow-hidden flex flex-col select-none">
        <div className="h-7 px-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-sans text-white/40 tracking-wider">nexusflow.io/app</span>
          <div className="w-8" />
        </div>
        <div className="relative flex-1 p-3.5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(229,9,20,0.15),transparent_70%)]" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-widest text-[#E50914] uppercase">
              AGENTIC PIPELINE
            </span>
            <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
              OPERATIONAL
            </span>
          </div>
          <div className="relative z-10 my-auto space-y-2">
            <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-left">
              <div className="text-[11px] font-semibold text-white/90">Event Trigger</div>
              <div className="text-[9px] text-white/40 mt-0.5">Webhook Ingestion &amp; Dispatch</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#E50914]/10 border border-[#E50914]/30 text-left shadow-[0_0_15px_rgba(229,9,20,0.15)]">
              <div className="text-[11px] font-semibold text-white">AI Orchestrator Node</div>
              <div className="text-[9px] text-white/60 mt-0.5">Multi-Agent Task Routing</div>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between text-[10px] text-white/40 border-t border-white/5 pt-2">
            <span>SOCKET.IO REALTIME</span>
            <span>REST API</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. Kroma Design System (UI Kit & Component Architecture)
  if (pId === 3) {
    return (
      <div className="relative w-full h-full bg-[#0A0A0E] rounded-xl border border-white/10 overflow-hidden flex flex-col select-none">
        <div className="h-7 px-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-sans text-white/40 tracking-wider">kroma-ui.dev</span>
          <div className="w-8" />
        </div>
        <div className="relative flex-1 p-3.5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.15),transparent_70%)]" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-widest text-[#E50914] uppercase">
              DESIGN TOKENS
            </span>
            <span className="text-[10px] text-white/40">WCAG AA</span>
          </div>
          <div className="relative z-10 my-auto space-y-2.5">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.4)]" />
              <div className="w-6 h-6 rounded bg-[#94000B]" />
              <div className="w-6 h-6 rounded bg-[#18181B] border border-white/10" />
              <div className="w-6 h-6 rounded bg-[#27272A] border border-white/10" />
              <div className="w-6 h-6 rounded bg-white/90" />
            </div>
            <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-2">
              <div className="px-2.5 py-1 rounded bg-[#E50914] text-white text-[10px] font-medium">
                Primary
              </div>
              <div className="px-2.5 py-1 rounded bg-white/10 text-white/70 text-[10px]">
                Ghost
              </div>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between text-[10px] text-white/40 border-t border-white/5 pt-2">
            <span>40+ PRIMITIVES</span>
            <span>RADIX UI</span>
          </div>
        </div>
      </div>
    );
  }

  // 4. OmniPay HyperLedger (Fintech Core Dashboard)
  if (pId === 4) {
    return (
      <div className="relative w-full h-full bg-[#0A0A0E] rounded-xl border border-white/10 overflow-hidden flex flex-col select-none">
        <div className="h-7 px-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-sans text-white/40 tracking-wider">omnipay.io/ledger</span>
          <div className="w-8" />
        </div>
        <div className="relative flex-1 p-3.5 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.15),transparent_70%)]" />
          <div className="relative z-10 text-left">
            <span className="text-[9px] text-white/40 tracking-wider uppercase">
              Settled Volume
            </span>
            <div className="text-lg font-condensed font-bold text-white tracking-wide">
              $1,428,950<span className="text-[#E50914]">.00</span>
            </div>
          </div>
          <div className="relative h-14 w-full flex items-end my-auto">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
              <defs>
                <linearGradient id={`grad-fintech-${pId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E50914" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E50914" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,35 Q20,15 40,25 T80,8 T100,2"
                fill="none"
                stroke="#E50914"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M0,35 Q20,15 40,25 T80,8 T100,2 L100,40 L0,40 Z"
                fill={`url(#grad-fintech-${pId})`}
              />
            </svg>
          </div>
          <div className="relative z-10 flex items-center justify-between text-[10px] text-white/40 border-t border-white/5 pt-2">
            <span>AUDIT TRAIL</span>
            <span>TAMPER-PROOF</span>
          </div>
        </div>
      </div>
    );
  }

  // 5. Vanguard Cyber Sentinel (AI Threat Intelligence)
  return (
    <div className="relative w-full h-full bg-[#0A0A0E] rounded-xl border border-white/10 overflow-hidden flex flex-col select-none">
      <div className="h-7 px-3 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
        </div>
        <span className="text-[10px] font-sans text-white/40 tracking-wider">vanguard.security</span>
        <div className="w-8" />
      </div>
      <div className="relative flex-1 p-3.5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.18),transparent_70%)]" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[10px] font-medium tracking-widest text-[#E50914] uppercase">
            SECURITY STATUS
          </span>
          <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
            PROTECTED
          </span>
        </div>
        <div className="relative z-10 my-auto flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E50914] to-[#800000] flex items-center justify-center text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]">
              <span className="text-sm font-bold">V</span>
            </div>
          </div>
          <span className="text-[10px] text-white/60 mt-2 font-medium">
            Active Telemetry Monitoring
          </span>
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] text-white/40 border-t border-white/5 pt-2">
          <span>ENCRYPTED ENDPOINTS</span>
          <span>FASTAPI CORE</span>
        </div>
      </div>
    </div>
  );
};

export const Layer2Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const [projects, setProjects] = useState<Project[]>(defaultProjects.slice(0, 5));
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Fetch projects data with offline fallback and auto-sync on tab focus
  useEffect(() => {
    let isMounted = true;
    const fetchLatest = () => {
      getProjects().then((data) => {
        if (isMounted && data.length > 0) {
          const fresh = data.slice(0, 5);
          setProjects(fresh);
          setSelectedProject((prev) => {
            if (!prev) return null;
            return fresh.find((p) => p.id === prev.id) || prev;
          });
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

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Body Scroll Lock & Lenis Control when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.lenis?.start();
    };
  }, [selectedProject]);

  const numCards = projects.length || 5;
  const centerIdx = Math.floor(numCards / 2); // 2 for 5 cards
  const angleStep = 11; // 11-degree offset per card for natural, elegant arc
  const maxWheelAngle = (numCards - 1 - centerIdx) * angleStep; // 22 degrees for 5 cards

  // GSAP ScrollTrigger Scrubbing over CSS Sticky Track
  const { contextSafe } = useGSAP(
    () => {
      if (!containerRef.current || !deckRef.current || numCards === 0) return;

      // Smoothly rotate the radial deck along the sticky scroll distance
      gsap.fromTo(
        deckRef.current,
        { rotation: maxWheelAngle },
        {
          rotation: -maxWheelAngle,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
            onUpdate: () => {
              if (!deckRef.current) return;
              const currentRot = gsap.getProperty(deckRef.current, 'rotation') as number;
              let bestDiff = Infinity;
              let bestIndex = 0;

              for (let i = 0; i < numCards; i++) {
                const cardBaseAngle = (i - centerIdx) * angleStep;
                const effectiveAngle = cardBaseAngle + currentRot;
                const diff = Math.abs(effectiveAngle);
                if (diff < bestDiff) {
                  bestDiff = diff;
                  bestIndex = i;
                }
              }
              // Prevent redundant React re-renders during high-frequency scroll scrubbing
              setActiveIndex((prev) => (prev !== bestIndex ? bestIndex : prev));
            },
          },
        }
      );
    },
    { scope: containerRef, dependencies: [projects], revertOnUpdate: true }
  );

  // Rotate deck to target card index and synchronize scroll position (Wrapped in contextSafe)
  const rotateToCard = contextSafe((targetIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(numCards - 1, targetIndex));
    setActiveIndex(clampedIndex);
    if (!deckRef.current || !containerRef.current) return;

    const targetAngle = -(clampedIndex - centerIdx) * angleStep;
    gsap.to(deckRef.current, {
      rotation: targetAngle,
      duration: 0.8,
      ease: 'power3.out',
    });

    const targetProgress = numCards > 1 ? clampedIndex / (numCards - 1) : 0;
    const containerTop = containerRef.current.offsetTop;
    const scrollDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetScrollY = containerTop + targetProgress * scrollDistance;
    if (window.lenis) {
      window.lenis.scrollTo(targetScrollY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  });

  // Manual navigation handlers (Clean linear navigation without loop)
  const handlePrev = () => {
    if (activeIndex > 0) {
      rotateToCard(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < numCards - 1) {
      rotateToCard(activeIndex + 1);
    }
  };

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative w-full h-[320vh] bg-[#070708] text-white select-none border-b border-white/5 overflow-x-clip"
    >
      {/* Sticky Fullscreen Stage (Pinned naturally by CSS without GSAP layout glitches) */}
      <div className="sticky top-0 w-full h-screen min-h-[680px] flex flex-col justify-between pt-20 sm:pt-22 md:pt-24 pb-4 overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[1000px] h-[55vh] bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.12),transparent_70%)] blur-3xl" />
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#070708] to-transparent z-10 pointer-events-none" />
        </div>

        {/* Clean Editorial Header & Deck Controls */}
        <div className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          {/* Section Title & Subtitle */}
          <div className="text-left">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E50914] font-semibold">
                SELECTED WORKS
              </span>
            </div>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl text-white font-extrabold tracking-tight uppercase leading-none">
              FEATURED PROJECTS
            </h2>
            <p className="text-xs sm:text-sm text-text-muted mt-2 max-w-lg leading-relaxed">
              Scroll untuk memutar busur karya interaktif atau klik kartu untuk bedah arsitektur teknis lengkap.
            </p>
          </div>

          {/* Deck Indicator, 5 Pagination Dots & Navigation Buttons */}
          <div className="flex items-center gap-3">
            {/* 5 Quick jump pagination micro-dots */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              {projects.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => rotateToCard(dotIdx)}
                  aria-label={`Jump to project ${dotIdx + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === dotIdx
                      ? 'w-5 bg-[#E50914] shadow-[0_0_8px_#E50914]'
                      : 'bg-white/20 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            {/* Card counter badge (01 / 05) */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-white/80">
              <span className="text-[#E50914] font-bold">0{activeIndex + 1}</span>
              <span className="text-white/30">/</span>
              <span>0{numCards}</span>
            </div>

            {/* Prev button */}
            <button
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-[#E50914] hover:border-[#E50914] disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:border-white/10 flex items-center justify-center text-white transition-all shadow-lg active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Next button */}
            <button
              onClick={handleNext}
              disabled={activeIndex === numCards - 1}
              aria-label="Next project"
              className="w-9 h-9 rounded-full border border-white/10 bg-white/5 hover:bg-[#E50914] hover:border-[#E50914] disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:border-white/10 flex items-center justify-center text-white transition-all shadow-lg active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center Stage: Natural Radial Arc Fan-Out Deck */}
        <div className="relative z-20 w-full flex-1 flex items-end justify-center pb-36 sm:pb-44 md:pb-48 pointer-events-auto">
          {/* Rotating Radial Wheel Container with Balanced 1050px Pivot */}
          <div
            ref={deckRef}
            className="relative flex items-center justify-center will-change-transform"
            style={{
              transformOrigin: '50% 1050px',
            }}
          >
            {projects.map((project, index) => {
              const cardBaseAngle = (index - centerIdx) * angleStep;
              const isActive = activeIndex === index;
              const isHovered = hoveredCardId === project.id;

              return (
                <div
                  key={project.id}
                  className="absolute will-change-transform transition-[filter] duration-300"
                  style={{
                    transformOrigin: '50% 1050px',
                    transform: `rotate(${cardBaseAngle}deg)`,
                    zIndex: isActive ? 40 : 20 - Math.abs(index - centerIdx),
                  }}
                  onMouseEnter={() => setHoveredCardId(project.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                >
                  {/* Framer Motion Layout Container for Smooth Morphing */}
                  <motion.div
                    layoutId={`project-card-${project.id}`}
                    onClick={() => {
                      if (!isActive) {
                        rotateToCard(index);
                      }
                      setSelectedProject(project);
                    }}
                    className={`relative w-[265px] sm:w-[290px] md:w-[315px] h-[345px] sm:h-[365px] md:h-[385px] rounded-2xl bg-[#0F0F13]/95 backdrop-blur-xl border cursor-pointer p-3 sm:p-3.5 flex flex-col justify-between transition-all duration-300 group ${
                      isActive
                        ? 'scale-[1.08] border-[#E50914] shadow-[0_0_35px_rgba(229,9,20,0.4),0_25px_60px_rgba(0,0,0,0.9)] opacity-100 ring-1 ring-[#E50914]/50'
                        : 'scale-95 border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.7)] opacity-60 hover:opacity-90 hover:border-white/30'
                    }`}
                  >
                    {/* Top Bar: Category Pill & Order Number */}
                    <div className="flex items-center justify-between text-xs font-mono tracking-wider text-white/70">
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-white/90 uppercase line-clamp-1 max-w-[190px]">
                        {project.category}
                      </span>
                      <span className="text-white/40">0{index + 1}</span>
                    </div>

                    {/* Clean Device Mockup Showcase */}
                    <div className="w-full flex-1 my-2 sm:my-2.5 overflow-hidden rounded-xl bg-black/60 border border-white/5 relative">
                      <ProjectMockupVisual
                        project={project}
                        isHovered={isHovered || isActive}
                      />
                    </div>

                    {/* Card Bottom Meta */}
                    <div className="flex flex-col text-left gap-1.5 pt-1">
                      <h3 className="font-condensed text-xl sm:text-2xl text-white font-bold uppercase tracking-wide group-hover:text-[#E50914] transition-colors leading-tight line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-text-muted line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Badges & Explore Pill */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                        <div className="flex items-center gap-1.5 overflow-hidden">
                          {project.tech_stack.slice(0, 3).map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-white/70 border border-white/5 whitespace-nowrap"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] font-semibold text-[#E50914] group-hover:translate-x-1 transition-transform shrink-0">
                          <span>EXPLORE</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =========================================================================
          MODAL DETAIL PROYEK (Clean Dark Editorial Morphing Modal via React Portal)
          ========================================================================= */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center py-16 md:py-20 px-4 min-h-screen">
                {/* Backdrop Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 bg-black/85 backdrop-blur-md"
                />

                {/* Modal Dialog Content */}
                <motion.div
                  layoutId={`project-card-${selectedProject.id}`}
                  data-lenis-prevent
                  className="relative z-10 w-full max-w-4xl max-h-[85vh] bg-[#0E0E12] border border-white/15 rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col text-left"
                >
                  {/* Modal Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#121216] shrink-0">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914] text-xs font-semibold uppercase">
                        {selectedProject.category}
                      </span>
                      <span className="text-xs text-white/40 font-mono">
                        PROJECT 0{selectedProject.id}
                      </span>
                    </div>

                    {/* Close Button */}
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-1.5 rounded-lg border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs"
                      aria-label="Close modal"
                    >
                      <span className="hidden sm:inline text-[10px] text-white/40">ESC</span>
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Modal Body (Scrollable with overscroll-contain & data-lenis-prevent) */}
                  <div
                    data-lenis-prevent
                    className="overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6 max-h-[calc(85vh-130px)] pr-2"
                  >
                    {/* Visual Showcase Banner */}
                    <div className="w-full h-56 sm:h-72 rounded-xl overflow-hidden bg-black/80 border border-white/10 shadow-inner">
                      <ProjectMockupVisual project={selectedProject} isHovered={true} />
                    </div>

                    {/* Title & Headline */}
                    <div>
                      <h3 className="font-condensed text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
                        {selectedProject.title}
                      </h3>
                      <p className="text-sm sm:text-base text-text-muted mt-2 leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Problem & Solution Architecture Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Problem Card */}
                      <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col gap-2">
                        <div className="text-xs font-semibold text-[#E50914] uppercase tracking-wider">
                          Tantangan &amp; Masalah
                        </div>
                        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                          {selectedProject.problem ||
                            'Mengatasi fragmentasi antarmuka dan beban latency rendering pada workflow komputasi tinggi tanpa mengorbankan estetika visual.'}
                        </p>
                      </div>

                      {/* Solution Card */}
                      <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Solusi Rekayasa Sistem</span>
                        </div>
                        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                          {selectedProject.solution ||
                            'Mengimplementasikan arsitektur modular terdesentralisasi dengan composable primitives dan optimasi GPU WebGL 60 FPS.'}
                        </p>
                      </div>
                    </div>

                    {/* Tech Stack Chips */}
                    <div>
                      <h4 className="text-xs text-white/50 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Code2 className="w-3.5 h-3.5 text-[#E50914]" />
                        <span>Teknologi &amp; Stack Utama</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech_stack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-white/90 hover:border-[#E50914]/50 transition-colors flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer / External Actions */}
                  <div className="px-6 py-4 bg-[#121216] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <div className="flex items-center gap-3">
                      {selectedProject.live_demo_url && (
                        <a
                          href={selectedProject.live_demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E50914] hover:bg-[#ff1e2b] text-white text-xs font-semibold tracking-wide shadow-[0_0_20px_rgba(229,9,20,0.5)] transition-all"
                        >
                          <span>LIVE DEMO</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {selectedProject.github_url && (
                        <a
                          href={selectedProject.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-medium transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>SOURCE CODE</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="px-4 py-2 rounded-lg text-xs text-white/60 hover:text-white transition-colors"
                    >
                      TUTUP DETAIL
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Layer2Projects;
