/**
 * Admin Dashboard - Overview Module
 * Displays high-level analytics, key metrics counters, and quick actions.
 */

import React from 'react';
import {
  FolderGit2,
  GraduationCap,
  Cpu,
  Mail,
  ExternalLink,
  PlusCircle,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Project, Experience, TechStack, InboxMessage } from '../../services/api';

interface DashboardOverviewProps {
  projects: Project[];
  experiences: Experience[];
  techStacks: TechStack[];
  inbox: InboxMessage[];
  unreadInboxCount: number;
  setActiveTab: (tab: 'projects' | 'experience' | 'profile' | 'inbox') => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  projects,
  experiences,
  techStacks,
  inbox,
  unreadInboxCount,
  setActiveTab,
}) => {
  const statCards = [
    {
      title: 'Total Proyek',
      value: projects.length,
      subtitle: 'Showcase Layer 2 Deck',
      icon: FolderGit2,
      tab: 'projects' as const,
      color: 'text-rose-400',
      bgGlow: 'from-rose-500/10 to-transparent',
    },
    {
      title: 'Riwayat Pengalaman',
      value: experiences.length,
      subtitle: 'Edukasi & Magang Layer 3',
      icon: GraduationCap,
      tab: 'experience' as const,
      color: 'text-amber-400',
      bgGlow: 'from-amber-500/10 to-transparent',
    },
    {
      title: 'Tech Stack & Tools',
      value: techStacks.length,
      subtitle: 'Badges Skill & Frameworks',
      icon: Cpu,
      tab: 'experience' as const,
      color: 'text-sky-400',
      bgGlow: 'from-sky-500/10 to-transparent',
    },
    {
      title: 'Pesan Masuk (Inbox)',
      value: inbox.length,
      subtitle: `${unreadInboxCount} belum dibaca`,
      icon: Mail,
      tab: 'inbox' as const,
      color: 'text-emerald-400',
      bgGlow: 'from-emerald-500/10 to-transparent',
      badge: unreadInboxCount > 0 ? `${unreadInboxCount} Baru` : undefined,
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#161618] via-[#121212] to-[#161618] border border-white/10 p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#E50914]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-white/70">
              <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
              <span>Antigravity Portfolio Control Panel</span>
            </div>
            <h1 className="font-anton text-3xl sm:text-4xl uppercase tracking-wider text-white">
              RINGKASAN & STATUS KONTEN
            </h1>
            <p className="text-sm text-white/60 max-w-xl">
              Kelola seluruh data portofolio secara dinamis dan real-time: Proyek unggulan, timeline
              pengalaman, skill badges, metrik counter, serta pesan masuk dari calon klien.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('projects')}
              className="px-5 py-3 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_20px_rgba(229,9,20,0.35)] transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Tambah Proyek</span>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
            >
              <ExternalLink className="w-4 h-4 text-[#E50914]" />
              <span>Lihat Website ↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* 4 Analytics Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={() => setActiveTab(card.tab)}
              className="group relative bg-[#121212] hover:bg-[#161618] border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${card.bgGlow} rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none`}
              />

              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-white/[0.03] border border-white/10 ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                {card.badge ? (
                  <span className="px-2.5 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914] font-mono text-[10px] uppercase font-bold tracking-wider animate-pulse">
                    {card.badge}
                  </span>
                ) : (
                  <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
                )}
              </div>

              <div className="space-y-1">
                <span className="font-anton text-4xl text-white tracking-wider block">
                  {card.value}
                </span>
                <h3 className="font-sans text-sm font-semibold text-white/90">{card.title}</h3>
                <p className="font-mono text-xs text-white/50">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Column Section: Recent Projects & Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects Preview */}
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="w-5 h-5 text-[#E50914]" />
              <h2 className="font-sans font-semibold text-white text-base">Proyek Unggulan Aktif</h2>
            </div>
            <button
              onClick={() => setActiveTab('projects')}
              className="text-xs font-mono uppercase tracking-wider text-[#E50914] hover:underline"
            >
              Kelola Semua ({projects.length})
            </button>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-10 rounded-lg overflow-hidden bg-black/50 border border-white/10 shrink-0">
                    <img
                      src={p.image_url}
                      alt={p.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=300&auto=format&fit=crop';
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{p.title}</h4>
                    <p className="text-xs text-white/50 font-mono truncate">{p.category}</p>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-white/40 shrink-0 ml-3">
                  Urutan: #{p.display_order || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inbox Messages */}
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-[#E50914]" />
              <h2 className="font-sans font-semibold text-white text-base">Pesan Kontak Pengunjung</h2>
            </div>
            <button
              onClick={() => setActiveTab('inbox')}
              className="text-xs font-mono uppercase tracking-wider text-[#E50914] hover:underline"
            >
              Lihat Inbox ({inbox.length})
            </button>
          </div>

          <div className="space-y-3">
            {inbox.length === 0 ? (
              <div className="py-12 text-center text-white/40 font-mono text-xs">
                Belum ada pesan masuk dari form kontak.
              </div>
            ) : (
              inbox.slice(0, 4).map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => setActiveTab('inbox')}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white truncate">
                        {msg.sender_name}
                      </span>
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-[#E50914] shrink-0 animate-pulse" />
                      )}
                    </div>
                    <p className="text-xs text-white/50 truncate font-mono">
                      {msg.subject || 'Tanpa subjek'} — {msg.message}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-white/40">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(msg.created_at).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
