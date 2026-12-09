/**
 * Admin Experience & Tech Stack Manager Module
 * CRUD for Layer 3 timeline (education & internship) and technology skill badges.
 */

import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Briefcase,
  Award,
  Plus,
  Edit3,
  Trash2,
  Cpu,
  Upload,
  Image as ImageIcon,
  X,
  Loader2,
  AlertTriangle,
  Layers,
} from 'lucide-react';
import {
  Experience,
  TechStack,
  createAdminExperience,
  updateAdminExperience,
  deleteAdminExperience,
  createAdminTechStack,
  updateAdminTechStack,
  deleteAdminTechStack,
} from '../../services/api';

interface ExperienceManagerProps {
  experiences: Experience[];
  techStacks: TechStack[];
  refreshData: () => Promise<void>;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

export const ExperienceManager: React.FC<ExperienceManagerProps> = ({
  experiences,
  techStacks,
  refreshData,
  showToast,
}) => {
  const [activeSection, setActiveSection] = useState<'timeline' | 'skills'>('timeline');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Experience Modal states
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [isExpDeleteModalOpen, setIsExpDeleteModalOpen] = useState(false);
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  const [expType, setExpType] = useState<'education' | 'internship' | 'certification'>('education');
  const [expTitle, setExpTitle] = useState('');
  const [expInstitution, setExpInstitution] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expDescription, setExpDescription] = useState('');
  const [expDisplayOrder, setExpDisplayOrder] = useState<number>(0);
  const [expImageUrl, setExpImageUrl] = useState('');
  const [expImageFile, setExpImageFile] = useState<File | null>(null);
  const [expImagePreview, setExpImagePreview] = useState<string | null>(null);

  // Helper to safely revoke object URL to prevent browser memory leaks
  const clearExpImagePreview = () => {
    if (expImagePreview && expImagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(expImagePreview);
    }
    setExpImageFile(null);
    setExpImagePreview(null);
  };

  // Revoke blob URL on unmount
  useEffect(() => {
    return () => {
      if (expImagePreview && expImagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(expImagePreview);
      }
    };
  }, [expImagePreview]);

  const handleCloseExpModal = () => {
    clearExpImagePreview();
    setIsExpModalOpen(false);
  };

  // ---------------------------------------------------------------------------
  // Experience Handlers
  // ---------------------------------------------------------------------------
  const handleOpenCreateExp = () => {
    clearExpImagePreview();
    setSelectedExp(null);
    setExpType('education');
    setExpTitle('');
    setExpInstitution('');
    setExpPeriod('');
    setExpDescription('');
    setExpDisplayOrder(experiences.length + 1);
    setExpImageUrl('');
    setExpImageFile(null);
    setExpImagePreview(null);
    setIsExpModalOpen(true);
  };

  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [isSkillDeleteModalOpen, setIsSkillDeleteModalOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<TechStack | null>(null);

  const [skillName, setSkillName] = useState('');
  const [skillCategory, setSkillCategory] = useState('');
  const [skillIconUrl, setSkillIconUrl] = useState('');
  const [skillDisplayOrder, setSkillDisplayOrder] = useState<number>(0);

  const handleOpenEditExp = (exp: Experience) => {
    clearExpImagePreview();
    setSelectedExp(exp);
    setExpType(exp.type);
    setExpTitle(exp.title);
    setExpInstitution(exp.institution);
    setExpPeriod(exp.period);
    setExpDescription(exp.description);
    setExpDisplayOrder(exp.display_order || 0);
    setExpImageUrl(exp.preview_image_url || '');
    setExpImageFile(null);
    setExpImagePreview(exp.preview_image_url || null);
    setIsExpModalOpen(true);
  };

  const handleExpFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setExpImageFile(file);
      if (expImagePreview && expImagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(expImagePreview);
      }
      setExpImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmitExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle.trim() || !expInstitution.trim() || !expPeriod.trim() || !expDescription.trim()) {
      showToast('Seluruh field pengalaman wajib diisi!', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('type', expType);
      formData.append('title', expTitle.trim());
      formData.append('institution', expInstitution.trim());
      formData.append('period', expPeriod.trim());
      formData.append('description', expDescription.trim());
      formData.append('display_order', String(expDisplayOrder));

      if (expImageFile) {
        formData.append('preview_image', expImageFile);
      } else if (expImageUrl.trim()) {
        formData.append('preview_image_url', expImageUrl.trim());
      }

      if (selectedExp) {
        await updateAdminExperience(selectedExp.id, formData);
        showToast('Riwayat pengalaman berhasil diperbarui!');
      } else {
        await createAdminExperience(formData);
        showToast('Riwayat baru berhasil ditambahkan!');
      }

      handleCloseExpModal();
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ExperienceManager] Error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal menyimpan riwayat.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteExp = async () => {
    if (!selectedExp) return;
    setIsSubmitting(true);
    try {
      await deleteAdminExperience(selectedExp.id);
      showToast('Riwayat berhasil dihapus!');
      setIsExpDeleteModalOpen(false);
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ExperienceManager] Delete error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal menghapus riwayat.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Tech Stack Handlers
  // ---------------------------------------------------------------------------
  const handleOpenCreateSkill = () => {
    setSelectedSkill(null);
    setSkillName('');
    setSkillCategory('Frontend');
    setSkillIconUrl('');
    setSkillDisplayOrder(techStacks.length + 1);
    setIsSkillModalOpen(true);
  };

  const handleOpenEditSkill = (skill: TechStack) => {
    setSelectedSkill(skill);
    setSkillName(skill.name);
    setSkillCategory(skill.category);
    setSkillIconUrl(skill.icon_url || '');
    setSkillDisplayOrder(skill.display_order || 0);
    setIsSkillModalOpen(true);
  };

  const handleSubmitSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim() || !skillCategory.trim()) {
      showToast('Nama skill dan kategori wajib diisi!', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: skillName.trim(),
        category: skillCategory.trim(),
        icon_url: skillIconUrl.trim() || undefined,
        display_order: skillDisplayOrder,
      };

      if (selectedSkill) {
        await updateAdminTechStack(selectedSkill.id, payload);
        showToast('Skill berhasil diperbarui!');
      } else {
        await createAdminTechStack(payload);
        showToast('Skill baru berhasil ditambahkan!');
      }

      setIsSkillModalOpen(false);
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ExperienceManager] Skill error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal menyimpan skill.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSkill = async () => {
    if (!selectedSkill) return;
    setIsSubmitting(true);
    try {
      await deleteAdminTechStack(selectedSkill.id);
      showToast('Skill berhasil dihapus!');
      setIsSkillDeleteModalOpen(false);
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ExperienceManager] Delete skill error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal menghapus skill.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Subtab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-anton text-2xl uppercase tracking-wider text-white">
            EXPERIENCE & TECH STACK
          </h2>
          <p className="font-mono text-xs text-white/50 tracking-wide uppercase">
            Kelola Timeline Pengalaman & Badges Skill (Layer 3)
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-2 p-1 rounded-xl bg-[#161618] border border-white/10 shrink-0">
          <button
            onClick={() => setActiveSection('timeline')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeSection === 'timeline'
                ? 'bg-[#E50914] text-white shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Timeline ({experiences.length})</span>
          </button>
          <button
            onClick={() => setActiveSection('skills')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeSection === 'skills'
                ? 'bg-[#E50914] text-white shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Tech Badges ({techStacks.length})</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: TIMELINE PENGALAMAN */}
      {activeSection === 'timeline' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={handleOpenCreateExp}
              className="px-4 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Riwayat Pengalaman</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-[#121212] border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl border shrink-0 ${
                      exp.type === 'education'
                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}
                  >
                    {exp.type === 'education' ? (
                      <GraduationCap className="w-6 h-6" />
                    ) : exp.type === 'certification' ? (
                      <Award className="w-6 h-6" />
                    ) : (
                      <Briefcase className="w-6 h-6" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-xs text-[#E50914] font-semibold">
                        {exp.period}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-white/[0.04] text-white/60">
                        {exp.type}
                      </span>
                      <span className="font-mono text-[10px] text-white/40">
                        Urutan #{exp.display_order || 0}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-white">{exp.title}</h3>
                    <p className="text-sm text-white/70 font-mono">{exp.institution}</p>
                    <p className="text-xs text-white/50 leading-relaxed max-w-2xl pt-1">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Thumbnail Preview & Action Buttons */}
                <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
                  {exp.preview_image_url && (
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-black/60 border border-white/10">
                      <img
                        src={exp.preview_image_url}
                        alt={exp.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop';
                        }}
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEditExp(exp)}
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white transition-colors"
                      title="Edit Riwayat"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedExp(exp);
                        setIsExpDeleteModalOpen(true);
                      }}
                      className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
                      title="Hapus Riwayat"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: TECH STACK BADGES */}
      {activeSection === 'skills' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={handleOpenCreateSkill}
              className="px-4 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Badge Skill</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {techStacks.map((skill) => (
              <div
                key={skill.id}
                className="bg-[#121212] border border-white/10 hover:border-white/20 rounded-xl p-4 flex items-center justify-between group transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#E50914] shrink-0 font-mono text-xs font-bold uppercase">
                    {skill.name.slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{skill.name}</h4>
                    <span className="text-[10px] font-mono text-white/50 block truncate">
                      {skill.category} • #{skill.display_order || 0}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleOpenEditSkill(skill)}
                    className="p-1.5 rounded-lg hover:bg-white/[0.08] text-white/50 hover:text-white transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedSkill(skill);
                      setIsSkillDeleteModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience Create/Edit Modal */}
      {isExpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={handleCloseExpModal}
              className="absolute top-5 right-5 p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <h3 className="font-anton text-2xl uppercase tracking-wider text-white">
                {selectedExp ? 'EDIT RIWAYAT' : 'TAMBAH RIWAYAT BARU'}
              </h3>
              <p className="font-mono text-xs text-white/50 tracking-wide uppercase mt-1">
                Timeline Pendidikan atau Pengalaman Magang
              </p>
            </div>

            <form onSubmit={handleSubmitExp} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Type */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Tipe Riwayat *
                  </label>
                  <select
                    value={expType}
                    onChange={(e) => setExpType(e.target.value as any)}
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  >
                    <option value="education">Education (Pendidikan)</option>
                    <option value="internship">Internship (Magang / Kerja)</option>
                    <option value="certification">Certification (Sertifikasi)</option>
                  </select>
                </div>

                {/* Display Order */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Urutan Tampil
                  </label>
                  <input
                    type="number"
                    value={expDisplayOrder}
                    onChange={(e) => setExpDisplayOrder(parseInt(e.target.value, 10) || 0)}
                    min={0}
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              {/* Title / Role */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Posisi / Gelar / Jurusan *
                </label>
                <input
                  type="text"
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  required
                  placeholder="Contoh: S1 Sistem Informasi (S.Kom) / Full-Stack Web Developer Intern"
                  className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                />
              </div>

              {/* Institution & Period */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Institusi / Perusahaan *
                  </label>
                  <input
                    type="text"
                    value={expInstitution}
                    onChange={(e) => setExpInstitution(e.target.value)}
                    required
                    placeholder="Contoh: Universitas / PT Digital Solusindo"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Periode Waktu *
                  </label>
                  <input
                    type="text"
                    value={expPeriod}
                    onChange={(e) => setExpPeriod(e.target.value)}
                    required
                    placeholder="Contoh: 2022 – Agu 2026"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Deskripsi Kegiatan *
                </label>
                <textarea
                  rows={3}
                  value={expDescription}
                  onChange={(e) => setExpDescription(e.target.value)}
                  required
                  placeholder="Fokus mata kuliah, tanggung jawab tim, atau pencapaian..."
                  className="w-full bg-[#18181A] border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors resize-none"
                />
              </div>

              {/* Thumbnail Image Upload (Multer) */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Gambar Thumbnail Hover Preview (Opsional)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="border-2 border-dashed border-white/15 hover:border-[#E50914]/50 rounded-xl p-3 flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-white/[0.01]">
                    <Upload className="w-5 h-5 text-[#E50914]" />
                    <span className="text-xs font-mono text-white/70">
                      {expImageFile ? expImageFile.name : 'Pilih Berkas Gambar'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleExpFileChange}
                      className="hidden"
                    />
                  </label>
                  <div className="border border-white/10 rounded-xl p-2 bg-black/40 flex items-center justify-center min-h-[80px]">
                    {expImagePreview ? (
                      <img
                        src={expImagePreview}
                        alt="Preview"
                        className="w-full h-16 object-cover rounded-lg"
                      />
                    ) : (
                      <span className="text-white/30 text-[11px] font-mono">Tanpa gambar preview</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleCloseExpModal}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all disabled:opacity-50"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Simpan Riwayat</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Experience Delete Confirmation Modal */}
      {isExpDeleteModalOpen && selectedExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h3 className="font-anton text-2xl uppercase tracking-wider text-white">HAPUS RIWAYAT?</h3>
            <p className="text-sm text-white/60 mt-2">
              Hapus riwayat <span className="text-white font-semibold">"{selectedExp.title}"</span>?
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsExpDeleteModalOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDeleteExp}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-semibold uppercase"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Ya, Hapus</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skill Modal */}
      {isSkillModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsSkillModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-white/40 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <h3 className="font-anton text-2xl uppercase tracking-wider text-white">
                {selectedSkill ? 'EDIT SKILL BADGE' : 'TAMBAH SKILL BARU'}
              </h3>
            </div>

            <form onSubmit={handleSubmitSkill} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Nama Skill / Tools *
                </label>
                <input
                  type="text"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  required
                  placeholder="Contoh: Laravel, React, PHP"
                  className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Kategori *
                </label>
                <input
                  type="text"
                  value={skillCategory}
                  onChange={(e) => setSkillCategory(e.target.value)}
                  required
                  placeholder="Frontend, Backend, Database, Tools"
                  className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Urutan Tampil
                </label>
                <input
                  type="number"
                  value={skillDisplayOrder}
                  onChange={(e) => setSkillDisplayOrder(parseInt(e.target.value, 10) || 0)}
                  min={0}
                  className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsSkillModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase flex items-center gap-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Simpan Skill</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Skill Delete Confirmation Modal */}
      {isSkillDeleteModalOpen && selectedSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h3 className="font-anton text-2xl uppercase tracking-wider text-white">HAPUS SKILL?</h3>
            <p className="text-sm text-white/60 mt-2">
              Hapus badge <span className="text-white font-semibold">"{selectedSkill.name}"</span>?
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsSkillDeleteModalOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDeleteSkill}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-semibold uppercase"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Ya, Hapus</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExperienceManager;
