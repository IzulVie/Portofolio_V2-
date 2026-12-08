/**
 * Admin Projects Manager Module
 * Full CRUD management for Layer 2 featured projects with image upload via Multer.
 */

import React, { useState, useEffect } from 'react';
import {
  FolderGit2,
  Plus,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  Upload,
  Image as ImageIcon,
  X,
  Loader2,
  AlertTriangle,
  Github,
  Globe,
  Tag,
} from 'lucide-react';
import {
  Project,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
} from '../../services/api';

interface ProjectsManagerProps {
  projects: Project[];
  refreshData: () => Promise<void>;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

export const ProjectsManager: React.FC<ProjectsManagerProps> = ({
  projects,
  refreshData,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [techStackInput, setTechStackInput] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Helper to safely revoke object URL to prevent browser memory leaks
  const clearImagePreview = () => {
    if (imagePreview && imagePreview.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview(null);
  };

  // Revoke blob URL when component unmounts
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleCloseModal = () => {
    clearImagePreview();
    setIsModalOpen(false);
  };

  // Open modal for Create
  const handleOpenCreateModal = () => {
    clearImagePreview();
    setSelectedProject(null);
    setTitle('');
    setSlug('');
    setCategory('');
    setDescription('');
    setTechStackInput('');
    setLiveDemoUrl('');
    setGithubUrl('');
    setDisplayOrder(projects.length + 1);
    setImageUrl('');
    setImageFile(null);
    setImagePreview(null);
    setIsModalOpen(true);
  };

  // Open modal for Edit
  const handleOpenEditModal = (project: Project) => {
    clearImagePreview();
    setSelectedProject(project);
    setTitle(project.title);
    setSlug(project.slug);
    setCategory(project.category);
    setDescription(project.description);
    setTechStackInput(
      Array.isArray(project.tech_stack)
        ? project.tech_stack.join(', ')
        : (project.tech_stack as any) || ''
    );
    setLiveDemoUrl(project.live_demo_url || '');
    setGithubUrl(project.github_url || '');
    setDisplayOrder(project.display_order || 0);
    setImageUrl(project.image_url || '');
    setImageFile(null);
    setImagePreview(project.image_url || null);
    setIsModalOpen(true);
  };

  // Open Delete confirmation
  const handleOpenDeleteModal = (project: Project) => {
    setSelectedProject(project);
    setIsDeleteModalOpen(true);
  };

  // Handle file select with safe blob URL revocation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      // Revoke previous blob URL if any
      if (imagePreview && imagePreview.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  // Submit Create or Update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category.trim() || !description.trim()) {
      showToast('Judul, kategori, dan deskripsi wajib diisi!', 'error');
      return;
    }

    if (!selectedProject && !imageFile && !imageUrl.trim()) {
      showToast('Gambar cover proyek wajib diunggah atau diberikan link URL!', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      if (slug.trim()) formData.append('slug', slug.trim());
      formData.append('category', category.trim());
      formData.append('description', description.trim());

      // Parse tech stack comma separated
      const stackArray = techStackInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      formData.append('tech_stack', JSON.stringify(stackArray));

      if (liveDemoUrl.trim()) formData.append('live_demo_url', liveDemoUrl.trim());
      if (githubUrl.trim()) formData.append('github_url', githubUrl.trim());
      formData.append('display_order', String(displayOrder));

      if (imageFile) {
        formData.append('image', imageFile);
      } else if (imageUrl.trim()) {
        formData.append('image_url', imageUrl.trim());
      }

      if (selectedProject) {
        await updateAdminProject(selectedProject.id, formData);
        showToast('Proyek berhasil diperbarui!');
      } else {
        await createAdminProject(formData);
        showToast('Proyek baru berhasil ditambahkan!');
      }

      handleCloseModal();
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ProjectsManager] Submit error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal menyimpan proyek.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirm delete
  const handleDelete = async () => {
    if (!selectedProject) return;
    setIsSubmitting(true);
    try {
      await deleteAdminProject(selectedProject.id);
      showToast('Proyek berhasil dihapus!');
      setIsDeleteModalOpen(false);
      await refreshData();
    } catch (err: any) {
      if (import.meta.env.DEV) {
        console.error('[ProjectsManager] Delete error:', err);
      }
      const msg = err.response?.data?.message || 'Gagal menghapus proyek.';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter projects by search query
  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (Array.isArray(p.tech_stack) &&
        p.tech_stack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-anton text-2xl uppercase tracking-wider text-white">
            PROJECTS MANAGER
          </h2>
          <p className="font-mono text-xs text-white/50 tracking-wide uppercase">
            Kelola Portofolio Radial Deck (Layer 2)
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau kategori..."
              className="bg-[#121212] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#E50914] w-48 sm:w-64 transition-all"
            />
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="px-4 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Proyek</span>
          </button>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-white/80">
            <thead className="bg-[#161618] border-b border-white/10 font-mono text-[11px] uppercase tracking-wider text-white/50">
              <tr>
                <th className="py-4 px-5">Cover</th>
                <th className="py-4 px-5">Judul & Kategori</th>
                <th className="py-4 px-5">Tech Stack</th>
                <th className="py-4 px-5">Urutan</th>
                <th className="py-4 px-5">Tautan</th>
                <th className="py-4 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-white/40 font-mono text-xs">
                    {searchQuery ? 'Tidak ada proyek yang sesuai dengan pencarian.' : 'Belum ada data proyek.'}
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-white/[0.02] transition-colors">
                    {/* Cover Thumbnail */}
                    <td className="py-4 px-5">
                      <div className="w-16 h-12 rounded-lg overflow-hidden bg-black/60 border border-white/10 shrink-0">
                        <img
                          src={project.image_url}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=300&auto=format&fit=crop';
                          }}
                        />
                      </div>
                    </td>

                    {/* Title & Category */}
                    <td className="py-4 px-5">
                      <h4 className="font-semibold text-white text-sm">{project.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="inline-block px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-mono text-white/60">
                          {project.category}
                        </span>
                        <span className="text-[10px] font-mono text-white/40">/{project.slug}</span>
                      </div>
                    </td>

                    {/* Tech Stack */}
                    <td className="py-4 px-5 max-w-xs">
                      <div className="flex flex-wrap gap-1.5">
                        {Array.isArray(project.tech_stack) &&
                          project.tech_stack.slice(0, 4).map((tech, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/5 text-[10px] font-mono text-white/70"
                            >
                              {tech}
                            </span>
                          ))}
                        {Array.isArray(project.tech_stack) && project.tech_stack.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-white/[0.02] text-[10px] font-mono text-white/40">
                            +{project.tech_stack.length - 4}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Display Order */}
                    <td className="py-4 px-5 font-mono text-xs text-white/60">
                      #{project.display_order || 0}
                    </td>

                    {/* Links */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2 text-white/50">
                        {project.live_demo_url && (
                          <a
                            href={project.live_demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-white/[0.03] hover:text-[#E50914] transition-colors"
                            title="Live Demo"
                          >
                            <Globe className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-white/[0.03] hover:text-[#E50914] transition-colors"
                            title="GitHub Repository"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEditModal(project)}
                          className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white transition-colors"
                          title="Edit Proyek"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenDeleteModal(project)}
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
                          title="Hapus Proyek"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit Project */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <h3 className="font-anton text-2xl uppercase tracking-wider text-white">
                {selectedProject ? 'EDIT PROYEK' : 'TAMBAH PROYEK BARU'}
              </h3>
              <p className="font-mono text-xs text-white/50 tracking-wide uppercase mt-1">
                Lengkapi rincian showcase portofolio
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Title */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Judul Proyek *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="Contoh: Aetheria Studio"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Slug URL (Opsional)
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="aetheria-studio"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Kategori *
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    placeholder="Contoh: Creative Web & 3D"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>

                {/* Display Order */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Urutan Tampil (Display Order)
                  </label>
                  <input
                    type="number"
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(parseInt(e.target.value, 10) || 0)}
                    min={0}
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Deskripsi Proyek *
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  placeholder="Deskripsi singkat mengenai arsitektur, tantangan teknis, dan solusi..."
                  className="w-full bg-[#18181A] border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors resize-none"
                />
              </div>

              {/* Tech Stack */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Tech Stack (Pisahkan dengan koma)
                </label>
                <div className="relative">
                  <Tag className="w-4 h-4 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                    placeholder="React, TypeScript, Tailwind CSS, Three.js"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              {/* Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Tautan Live Demo
                  </label>
                  <input
                    type="url"
                    value={liveDemoUrl}
                    onChange={(e) => setLiveDemoUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                    Tautan GitHub Repository
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/username/repo"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E50914] transition-colors"
                  />
                </div>
              </div>

              {/* Cover Image Upload (Multer) & Preview */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-white/70 mb-1.5">
                  Gambar Cover Proyek (Multer Multipart / URL)
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* File Upload Box */}
                  <label className="border-2 border-dashed border-white/15 hover:border-[#E50914]/50 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
                    <Upload className="w-6 h-6 text-[#E50914]" />
                    <span className="text-xs font-mono text-white/70">
                      {imageFile ? imageFile.name : 'Pilih Berkas Gambar (Max 5MB)'}
                    </span>
                    <span className="text-[10px] text-white/40">PNG, JPG, WEBP</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {/* Image Preview Box */}
                  <div className="border border-white/10 rounded-xl p-2 bg-black/40 flex items-center justify-center min-h-[100px] overflow-hidden relative">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-24 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-white/30 text-xs font-mono">
                        <ImageIcon className="w-5 h-5" />
                        <span>Belum ada gambar terpilih</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Fallback Direct URL input */}
                <div className="mt-3">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      if (!imageFile) setImagePreview(e.target.value);
                    }}
                    placeholder="Atau masukkan tautan URL gambar (opsional): /uploads/... atau https://..."
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-[#E50914] transition-colors font-mono"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-[#E50914] hover:bg-[#C4121A] text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_15px_rgba(229,9,20,0.35)] transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{selectedProject ? 'Perbarui Proyek' : 'Simpan Proyek'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#121212] border border-white/10 rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <h3 className="font-anton text-2xl uppercase tracking-wider text-white">
              HAPUS PROYEK INI?
            </h3>
            <p className="text-sm text-white/60 mt-2">
              Apakah Anda yakin ingin menghapus proyek{' '}
              <span className="text-white font-semibold">"{selectedProject.title}"</span>? Tindakan
              ini bersifat permanen dan tidak dapat dibatalkan.
            </p>

            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Ya, Hapus Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsManager;
