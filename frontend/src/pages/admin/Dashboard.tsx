/**
 * Admin Dashboard - Main Container
 * Central administration and content management panel for the portfolio.
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  getProjects,
  getExperiences,
  getTechStacks,
  getProfile,
  getAdminInbox,
  Project,
  Experience,
  TechStack,
  ProfileMetrics,
  InboxMessage,
  defaultProfile,
} from '../../services/api';

import { DashboardOverview } from '../../components/admin/DashboardOverview';
import { ProjectsManager } from '../../components/admin/ProjectsManager';
import { ExperienceManager } from '../../components/admin/ExperienceManager';
import { ProfileEditor } from '../../components/admin/ProfileEditor';
import { InboxViewer } from '../../components/admin/InboxViewer';

import {
  LayoutDashboard,
  FolderGit2,
  GraduationCap,
  Sliders,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

type TabKey = 'overview' | 'projects' | 'experience' | 'profile' | 'inbox';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Active Tab
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [techStacks, setTechStacks] = useState<TechStack[]>([]);
  const [profile, setProfile] = useState<ProfileMetrics>(defaultProfile);
  const [inbox, setInbox] = useState<InboxMessage[]>([]);
  const [unreadInboxCount, setUnreadInboxCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  // Toast state & timer ref
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Fetch all CMS data
  const loadDashboardData = useCallback(async () => {
    try {
      const [projData, expData, skillData, profData, inboxData] = await Promise.all([
        getProjects(),
        getExperiences(),
        getTechStacks(),
        getProfile(),
        getAdminInbox().catch((err) => {
          if (import.meta.env.DEV) {
            console.warn('[Dashboard] Could not fetch inbox:', err);
          }
          return { success: true, count: 0, unreadCount: 0, data: [] };
        }),
      ]);

      setProjects(projData);
      setExperiences(expData);
      setTechStacks(skillData);
      setProfile(profData);
      if (inboxData && inboxData.data) {
        setInbox(inboxData.data);
        setUnreadInboxCount(inboxData.unreadCount || 0);
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[Dashboard] Error fetching CMS data:', error);
      }
      showToast('Gagal memuat beberapa data dari server.', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Handle Logout
  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const navItems = [
    { id: 'overview' as const, label: 'Ringkasan', icon: LayoutDashboard },
    {
      id: 'projects' as const,
      label: 'Proyek Unggulan',
      icon: FolderGit2,
      badge: projects.length,
    },
    {
      id: 'experience' as const,
      label: 'Experience & Skills',
      icon: GraduationCap,
      badge: experiences.length + techStacks.length,
    },
    { id: 'profile' as const, label: 'Profil & Metrik', icon: Sliders },
    {
      id: 'inbox' as const,
      label: 'Pesan Masuk',
      icon: Mail,
      badge: unreadInboxCount > 0 ? `${unreadInboxCount}` : undefined,
      highlightBadge: unreadInboxCount > 0,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col font-sans selection:bg-[#E50914] selection:text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
          <div
            className={`px-5 py-3.5 rounded-xl border flex items-center gap-3 shadow-2xl backdrop-blur-xl text-xs font-mono tracking-wide ${
              toast.type === 'success'
                ? 'bg-[#121212] border-emerald-500/40 text-emerald-300'
                : 'bg-[#121212] border-red-500/40 text-red-300'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-[#E50914] shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-white/10 bg-[#0B0B0B]/90 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-white/60 hover:text-white lg:hidden"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Logo Branding */}
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E50914] flex items-center justify-center text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-anton text-lg tracking-wider text-white uppercase">
                ZULFIKAR
              </span>
              <span className="font-mono text-[10px] uppercase text-[#E50914] tracking-widest font-bold">
                CMS
              </span>
            </div>
          </Link>
        </div>

        {/* Right Header Elements */}
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#E50914]" />
            <span>Lihat Website ↗</span>
          </a>

          {/* User badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-xs font-mono text-white/80">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{user?.username || 'admin'}</span>
          </div>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg bg-white/[0.03] hover:bg-red-500/10 text-white/60 hover:text-red-400 border border-white/10 hover:border-red-500/20 transition-all cursor-pointer"
            title="Keluar dari sesi"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Sidebar Navigation (Desktop) */}
        <aside className="w-64 border-r border-white/10 bg-[#0B0B0B] p-4 hidden lg:flex flex-col justify-between shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
          <div className="space-y-1">
            <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-white/40">
              Modul Manajemen
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#E50914] text-white font-semibold shadow-[0_4px_20px_rgba(229,9,20,0.35)]'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.highlightBadge
                          ? 'bg-white text-[#E50914] animate-pulse'
                          : isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white/[0.05] text-white/50'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* System status pill in footer of sidebar */}
          <div className="p-3.5 rounded-xl bg-[#121212] border border-white/10 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-white/70">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Database Connected</span>
            </div>
            <p className="text-[10px] font-mono text-white/40">
              Portfolio CMS • Active API
            </p>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md lg:hidden p-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div
              className="bg-[#121212] border border-white/10 rounded-2xl p-6 w-full max-w-xs space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-anton text-lg tracking-wider text-white">MENU NAVIGASI</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded text-white/50 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-mono text-xs uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-[#E50914] text-white font-semibold'
                        : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-xl bg-red-600/20 text-red-400 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {isLoading ? (
            <div className="h-96 flex flex-col items-center justify-center text-white/40 space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-[#E50914]" />
              <p className="font-mono text-xs tracking-wider uppercase">
                Memuat data administrasi...
              </p>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <DashboardOverview
                  projects={projects}
                  experiences={experiences}
                  techStacks={techStacks}
                  inbox={inbox}
                  unreadInboxCount={unreadInboxCount}
                  setActiveTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === 'projects' && (
                <ProjectsManager
                  projects={projects}
                  refreshData={loadDashboardData}
                  showToast={showToast}
                />
              )}

              {activeTab === 'experience' && (
                <ExperienceManager
                  experiences={experiences}
                  techStacks={techStacks}
                  refreshData={loadDashboardData}
                  showToast={showToast}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileEditor
                  profile={profile}
                  refreshData={loadDashboardData}
                  showToast={showToast}
                />
              )}

              {activeTab === 'inbox' && (
                <InboxViewer
                  inbox={inbox}
                  refreshData={loadDashboardData}
                  showToast={showToast}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
