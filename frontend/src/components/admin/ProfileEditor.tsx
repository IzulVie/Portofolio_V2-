/**
 * Admin Profile Metrics Editor Module
 * Edits Layer 1 Hero identity and statistical counter badges.
 */

import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  Save,
  RotateCcw,
  Sparkles,
  Loader2,
  Calendar,
  Briefcase,
  Users,
  Eye,
} from 'lucide-react';
import { ProfileMetrics, updateAdminProfile } from '../../services/api';

interface ProfileEditorProps {
  profile: ProfileMetrics;
  refreshData: () => Promise<void>;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

export const ProfileEditor: React.FC<ProfileEditorProps> = ({
  profile,
  refreshData,
  showToast,
}) => {
  const [fullName, setFullName] = useState(profile.full_name || '');
  const [headlineRole, setHeadlineRole] = useState(profile.headline_role || '');
  const [shortBio, setShortBio] = useState(profile.short_bio || '');
  const [yearsExp, setYearsExp] = useState<number>(profile.years_exp || 0);
  const [projectsCompleted, setProjectsCompleted] = useState<number>(
    profile.projects_completed || 0
  );
  const [happyClients, setHappyClients] = useState<number>(profile.happy_clients || 0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state if initial profile updates
  useEffect(() => {
    setFullName(profile.full_name || '');
    setHeadlineRole(profile.headline_role || '');
    setShortBio(profile.short_bio || '');
    setYearsExp(profile.years_exp || 0);
    setProjectsCompleted(profile.projects_completed || 0);
    setHappyClients(profile.happy_clients || 0);
  }, [profile]);

  const handleReset = () => {
    setFullName(profile.full_name || '');
    setHeadlineRole(profile.headline_role || '');
    setShortBio(profile.short_bio || '');
    setYearsExp(profile.years_exp || 0);
    setProjectsCompleted(profile.projects_completed || 0);
    setHappyClients(profile.happy_clients || 0);
    showToast('Form dikembalikan ke data tersimpan.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !headlineRole.trim() || !shortBio.trim()) {
      showToast('Nama lengkap, peranan, dan bio wajib diisi!', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateAdminProfile({
        full_name: fullName.trim(),
        headline_role: headlineRole.trim(),
        short_bio: shortBio.trim(),
        years_exp: yearsExp,
        projects_completed: projectsCompleted,
        happy_clients: happyClients,
      });

      showToast('Profil & metrik Layer 1 berhasil diperbarui!');
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ProfileEditor] Error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal memperbarui profil.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-anton text-2xl uppercase tracking-wider text-white">
          PROFILE & METRICS EDITOR
        </h2>
        <p className="font-mono text-xs text-white/50 tracking-wide uppercase">
          Perbarui Identitas Hero & Angka Statistik Counter (Layer 1)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Form (7 cols) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#121212] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl"
        >
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#E50914] font-semibold flex items-center gap-2">
              <UserCheck className="w-4 h-4" />
              <span>Identitas & Peranan Hero</span>
            </h3>

            {/* Full Name */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                Nama Lengkap *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
              />
            </div>

            {/* Headline Role */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                Headline Role / Sub-title *
              </label>
              <input
                type="text"
                value={headlineRole}
                onChange={(e) => setHeadlineRole(e.target.value)}
                required
                placeholder="Full-Stack Developer & Data Analyst"
                className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
              />
            </div>

            {/* Short Bio */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                Ringkasan Bio / Pernyataan Diri *
              </label>
              <textarea
                rows={4}
                value={shortBio}
                onChange={(e) => setShortBio(e.target.value)}
                required
                className="w-full bg-[#18181A] border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors resize-none leading-relaxed"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#E50914] font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Metrik Counter Layer 1</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Years Experience */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Tahun Pengalaman
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min={0}
                    value={yearsExp}
                    onChange={(e) => setYearsExp(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              {/* Projects Completed */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Proyek Selesai
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min={0}
                    value={projectsCompleted}
                    onChange={(e) => setProjectsCompleted(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>

              {/* Happy Clients */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Klien Puas
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min={0}
                    value={happyClients}
                    onChange={(e) => setHappyClients(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl pl-10 pr-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </form>

        {/* Live Preview Card (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/50">
            <Eye className="w-4 h-4 text-[#E50914]" />
            <span>Pratinjau Live Layer 1</span>
          </div>

          <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 sm:p-7 relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#E50914]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Identity Card */}
            <div>
              <span className="inline-block px-2.5 py-1 rounded-md bg-[#E50914]/15 text-[#E50914] font-mono text-[10px] uppercase font-semibold tracking-wider mb-2">
                {headlineRole || 'Peranan'}
              </span>
              <h4 className="font-anton text-2xl tracking-wider text-white uppercase">
                {fullName || 'Nama Lengkap'}
              </h4>
              <p className="text-xs text-white/60 leading-relaxed mt-2.5 font-sans">
                {shortBio || 'Bio pengantar akan tampil di sini...'}
              </p>
            </div>

            {/* Counter Preview Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
                <span className="font-anton text-2xl text-white block">{yearsExp}+</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 block mt-0.5">
                  Tahun Pengalaman
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
                <span className="font-anton text-2xl text-white block">{projectsCompleted}+</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 block mt-0.5">
                  Proyek Selesai
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
                <span className="font-anton text-2xl text-white block">{happyClients}+</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 block mt-0.5">
                  Klien Puas
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] font-mono text-white/40 flex items-center justify-between">
              <span>Status Basis Data:</span>
              <span className="text-emerald-400">Sinkron (MySQL ID: 1)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEditor;
