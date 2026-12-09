/**
 * API Service Client
 * Handles communication with the Express backend with offline fallbacks.
 */

import axios from 'axios';

export interface ProfileMetrics {
  id: number;
  full_name: string;
  headline_role: string;
  short_bio: string;
  years_exp: number;
  projects_completed: number;
  happy_clients: number;
  updated_at?: string;
}

export const defaultProfile: ProfileMetrics = {
  id: 1,
  full_name: 'Muhammad Zulfikar',
  headline_role: 'Full-Stack Developer & Data Analyst',
  short_bio:
    'Lulusan S1 Sistem Informasi yang berfokus pada pengembangan aplikasi web end-to-end dan analisis data terstruktur. Menggabungkan arsitektur sistem yang skalabel dengan pengolahan data akurat untuk menghasilkan solusi digital yang berdampak.',
  years_exp: 3,
  projects_completed: 18,
  happy_clients: 14,
};

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  image_url: string;
  description: string;
  tech_stack: string[];
  live_demo_url?: string;
  github_url?: string;
  display_order?: number;
  problem?: string;
  solution?: string;
  created_at?: string;
}

export const defaultProjects: Project[] = [
  {
    id: 1,
    title: 'Aetheria Interactive Studio',
    slug: 'aetheria-interactive-studio',
    category: 'Creative Web & 3D Experience',
    image_url: '/uploads/projects/aetheria-preview.webp',
    description:
      'Platform showcase digital interaktif dengan integrasi Three.js dan GSAP ScrollTrigger. Menghadirkan visualisasi spasial 60fps dengan navigasi non-linear dan micro-interactions halus.',
    tech_stack: ['React', 'Three.js', 'GSAP', 'Tailwind CSS', 'Vite'],
    live_demo_url: 'https://aetheria.example.com',
    github_url: 'https://github.com/example/aetheria-studio',
    display_order: 1,
    problem:
      'Website portfolio agensi konvensional cenderung statis dan gagal menarik retensi klien korporat kelas atas dalam 5 detik pertama kunjungan.',
    solution:
      'Membangun kanvas 3D interaktif berbasis WebGL dengan optimasi frustum culling, dynamic shader lighting, dan orchestrasi timeline GSAP berkinerja 60 FPS tanpa frame drop.',
  },
  {
    id: 2,
    title: 'Nexus Flow Agentic OS',
    slug: 'nexus-flow-agentic-os',
    category: 'Full-Stack SaaS Platform',
    image_url: '/uploads/projects/nexus-flow-preview.webp',
    description:
      'Dashboard automasi orkestrasi workflow AI agen dengan antarmuka grafis drag-and-drop node. Dilengkapi sistem autentikasi JWT terpusat, rate-limiting, dan koneksi realtime WebSocket.',
    tech_stack: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS', 'Socket.io'],
    live_demo_url: 'https://nexusflow.example.com',
    github_url: 'https://github.com/example/nexus-flow-os',
    display_order: 2,
    problem:
      'Pengelolaan alur kerja agen cerdas multi-tahap sulit dipantau secara transparan tanpa visualisasi status eksekusi real-time dan log audit terpusat.',
    solution:
      'Mengembangkan diagram editor node modular berbasis WebSockets dua arah, pipeline antrian terisolasi, serta rate-limiter adaptif untuk mencegah token limit bottleneck.',
  },
  {
    id: 3,
    title: 'Kroma Design System',
    slug: 'kroma-design-system',
    category: 'UI Kit & Component Architecture',
    image_url: '/uploads/projects/kroma-design-preview.webp',
    description:
      'Sistem desain modular enterprise dengan 40+ komponen aksesibel berstandar WCAG AA, dukungan mode gelap/terang adaptif, dan dokumentasi interaktif berbasis Storybook.',
    tech_stack: ['TypeScript', 'React', 'Tailwind CSS', 'Storybook', 'Radix UI'],
    live_demo_url: 'https://kroma-ui.example.com',
    github_url: 'https://github.com/example/kroma-design-system',
    display_order: 3,
    problem:
      'Inkonsistensi desain antar tim pengembang menyebabkan beban pemeliharaan CSS melonjak tinggi dan skor aksesibilitas web menurun drastis.',
    solution:
      'Merancang fondasi desain token komprehensif, arsitektur headless primitives dengan Radix UI, serta automated CI visual regression testing dengan Storybook.',
  },
  {
    id: 4,
    title: 'OmniPay HyperLedger',
    slug: 'omnipay-hyperledger',
    category: 'Fintech Core Dashboard',
    image_url: '/uploads/projects/omnipay-preview.webp',
    description:
      'Sistem monitoring transaksi keuangan bervolume tinggi dengan audit log tamper-proof, visualisasi analitik chart interaktif, serta manajemen multi-rekening instan.',
    tech_stack: ['React', 'Node.js', 'Express', 'MySQL', 'Chart.js', 'JWT'],
    live_demo_url: 'https://omnipay.example.com',
    github_url: 'https://github.com/example/omnipay-ledger',
    display_order: 4,
    problem:
      'Dashboard keuangan tradisional lambat saat merender ribuan riwayat mutasi per detik dan rentan terhadap ketidaksesuaian data rekonsiliasi.',
    solution:
      'Mengimplementasikan virtual scrolling list, caching agregasi server-side, koneksi database connection pool teroptimasi, dan enkripsi payload end-to-end.',
  },
  {
    id: 5,
    title: 'Vanguard Cyber Sentinel',
    slug: 'vanguard-cyber-sentinel',
    category: 'AI Threat Intelligence & SecOps',
    image_url: '/uploads/projects/vanguard-preview.webp',
    description:
      'Platform deteksi anomali siber bertenaga AI dengan visualisasi graf topologi jaringan real-time, mitigasi serangan otomatis, dan telemetri terenkripsi.',
    tech_stack: ['TypeScript', 'React', 'FastAPI', 'Three.js', 'Tailwind CSS'],
    live_demo_url: 'https://vanguard-sec.example.com',
    github_url: 'https://github.com/example/vanguard-sentinel',
    display_order: 5,
    problem:
      'Tim sekuriti kewalahan memilah jutaan log ancaman harian (alert fatigue) dan lambat dalam mengidentifikasi vektor serangan lateral yang kompleks.',
    solution:
      'Membangun visualisasi graf vektor interaktif 3D dengan clustering deteksi anomali real-time dan playbook mitigasi insiden otomatis satu-klik.',
  },
];

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

// Attach Authorization Bearer token automatically if available
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercept 401 unauthorized to automatically clear expired token
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
        // Clear token if expired or unauthorized
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Fetch profile and counter metrics
 */
export async function getProfile(): Promise<ProfileMetrics> {
  try {
    const response = await apiClient.get('/profile');
    if (response.data && response.data.success && response.data.data) {
      return response.data.data;
    }
    return defaultProfile;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn('[API Client] Backend unreachable, using fallback profile data:', error);
    }
    return defaultProfile;
  }
}

/**
 * Fetch featured projects for Layer 2 radial arc deck
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const response = await apiClient.get('/projects');
    if (response.data && response.data.success && Array.isArray(response.data.data) && response.data.data.length > 0) {
      // Map API data and add default problem/solution if not present
      return response.data.data.map((item: Project, index: number) => ({
        ...item,
        problem: item.problem || defaultProjects[index % defaultProjects.length]?.problem,
        solution: item.solution || defaultProjects[index % defaultProjects.length]?.solution,
      }));
    }
    return defaultProjects;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn('[API Client] Backend unreachable, using fallback projects data:', error);
    }
    return defaultProjects;
  }
}

export interface Experience {
  id: number;
  type: 'education' | 'internship' | 'certification';
  title: string;
  institution: string;
  period: string;
  description: string;
  preview_image_url?: string;
  display_order?: number;
}

export const defaultExperiences: Experience[] = [
  {
    id: 1,
    type: 'education',
    title: 'S1 Sistem Informasi (S.Kom)',
    institution: 'Fakultas Ilmu Komputer & Teknologi Informasi',
    period: '2022 – Nov 2026',
    description:
      'Lulus dengan IPK 3.69. Menyusun skripsi "Implementasi Sistem Informasi Arsip Digital Berbasis Web pada BPKD Jakarta Pusat", berfokus pada rekayasa perangkat lunak full-stack, arsitektur database MySQL, dan analisis data sistem.',
    preview_image_url: '/uploads/experiences/edu-campus.webp',
    display_order: 1,
  },
  {
    id: 2,
    type: 'internship',
    title: 'Full-Stack Web Developer Intern',
    institution: 'BPKD Jakarta Pusat',
    period: '2024 – 2025',
    description:
      'Mengembangkan sistem informasi arsip digital berbasis web (P_Arsip_BPKD) dan sistem SIMBA untuk digitalisasi pengelolaan dokumen serta optimasi query database MySQL.',
    preview_image_url: '/uploads/experiences/intern-bpkd.webp',
    display_order: 2,
  },
  {
    id: 3,
    type: 'certification',
    title: 'Sertifikasi Kompetensi BNSP',
    institution: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    period: '2026',
    description:
      'Lulus uji kompetensi profesi nasional di bidang rekayasa perangkat lunak, perancangan arsitektur sistem informasi, dan manajemen basis data.',
    preview_image_url: '/uploads/experiences/cert-bnsp.webp',
    display_order: 3,
  },
];

export async function getExperiences(): Promise<Experience[]> {
  try {
    const response = await apiClient.get('/experiences');
    if (response.data && response.data.success && Array.isArray(response.data.data) && response.data.data.length > 0) {
      return response.data.data;
    }
    return defaultExperiences;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn('[API Client] Using fallback experiences data:', error);
    }
    return defaultExperiences;
  }
}

export interface TechStack {
  id: number;
  name: string;
  category: string;
  icon_url?: string;
  display_order?: number;
}

export const defaultTechStacks: TechStack[] = [
  { id: 1, name: 'React.js', category: 'Frontend', icon_url: 'react', display_order: 1 },
  { id: 2, name: 'TypeScript', category: 'Frontend', icon_url: 'typescript', display_order: 2 },
  { id: 3, name: 'Tailwind CSS', category: 'Frontend', icon_url: 'tailwind', display_order: 3 },
  { id: 4, name: 'GSAP & ScrollTrigger', category: 'Frontend', icon_url: 'gsap', display_order: 4 },
  { id: 5, name: 'Framer Motion', category: 'Frontend', icon_url: 'framer', display_order: 5 },
  { id: 6, name: 'Vite', category: 'Frontend', icon_url: 'vite', display_order: 6 },
  { id: 7, name: 'Node.js', category: 'Backend', icon_url: 'nodejs', display_order: 7 },
  { id: 8, name: 'Express.js', category: 'Backend', icon_url: 'express', display_order: 8 },
  { id: 9, name: 'MySQL', category: 'Database', icon_url: 'mysql', display_order: 9 },
  { id: 10, name: 'REST API Architecture', category: 'Backend', icon_url: 'api', display_order: 10 },
  { id: 11, name: 'JWT Authentication', category: 'Security', icon_url: 'jwt', display_order: 11 },
  { id: 12, name: 'Git & GitHub', category: 'Tools', icon_url: 'git', display_order: 12 },
  { id: 13, name: 'Postman', category: 'Tools', icon_url: 'postman', display_order: 13 },
  { id: 14, name: 'Figma', category: 'UI/UX', icon_url: 'figma', display_order: 14 },
];

export async function getTechStacks(): Promise<TechStack[]> {
  try {
    const response = await apiClient.get('/tech-stacks');
    if (response.data && response.data.success && Array.isArray(response.data.data) && response.data.data.length > 0) {
      return response.data.data;
    }
    return defaultTechStacks;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn('[API Client] Using fallback tech stacks data:', error);
    }
    return defaultTechStacks;
  }
}

export interface ContactPayload {
  sender_name: string;
  sender_email: string;
  subject?: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    created_at: string;
  };
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const response = await apiClient.post('/contact', payload);
  return response.data;
}

// -----------------------------------------------------------------------------
// ADMIN CMS API SERVICES
// -----------------------------------------------------------------------------

export interface AdminUser {
  id: number;
  username: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: AdminUser;
  };
}

export interface InboxMessage {
  id: number;
  sender_name: string;
  sender_email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface InboxResponse {
  success: boolean;
  count: number;
  unreadCount: number;
  data: InboxMessage[];
}

/**
 * Admin Authentication
 */
export async function adminLogin(credentials: { username: string; password: string }): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/admin/login', credentials);
  return response.data;
}

export async function getAdminMe(): Promise<{ success: boolean; data: AdminUser }> {
  const response = await apiClient.get('/admin/me');
  return response.data;
}

/**
 * Admin Profile & Metrics
 */
export async function updateAdminProfile(data: Partial<ProfileMetrics>): Promise<{ success: boolean; message: string; data: ProfileMetrics }> {
  const response = await apiClient.put('/admin/profile', data);
  return response.data;
}

/**
 * Admin Projects CRUD
 */
export async function createAdminProject(formData: FormData): Promise<{ success: boolean; message: string; data: Project }> {
  const response = await apiClient.post('/admin/projects', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function updateAdminProject(id: number, formData: FormData): Promise<{ success: boolean; message: string; data: Project }> {
  const response = await apiClient.put(`/admin/projects/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function deleteAdminProject(id: number): Promise<{ success: boolean; message: string }> {
  const response = await apiClient.delete(`/admin/projects/${id}`);
  return response.data;
}

/**
 * Admin Experience CRUD
 */
export async function createAdminExperience(formData: FormData): Promise<{ success: boolean; message: string; data: Experience }> {
  const response = await apiClient.post('/admin/experiences', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function updateAdminExperience(id: number, formData: FormData): Promise<{ success: boolean; message: string; data: Experience }> {
  const response = await apiClient.put(`/admin/experiences/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function deleteAdminExperience(id: number): Promise<{ success: boolean; message: string }> {
  const response = await apiClient.delete(`/admin/experiences/${id}`);
  return response.data;
}

/**
 * Admin Tech Stacks CRUD
 */
export async function createAdminTechStack(data: { name: string; category: string; icon_url?: string; display_order?: number }): Promise<{ success: boolean; message: string; data: TechStack }> {
  const response = await apiClient.post('/admin/tech-stacks', data);
  return response.data;
}

export async function updateAdminTechStack(id: number, data: { name?: string; category?: string; icon_url?: string; display_order?: number }): Promise<{ success: boolean; message: string; data: TechStack }> {
  const response = await apiClient.put(`/admin/tech-stacks/${id}`, data);
  return response.data;
}

export async function deleteAdminTechStack(id: number): Promise<{ success: boolean; message: string }> {
  const response = await apiClient.delete(`/admin/tech-stacks/${id}`);
  return response.data;
}

/**
 * Admin Inbox Management
 */
export async function getAdminInbox(): Promise<InboxResponse> {
  const response = await apiClient.get<InboxResponse>('/admin/inbox');
  return response.data;
}

export async function markInboxRead(id: number): Promise<{ success: boolean; message: string }> {
  const response = await apiClient.patch(`/admin/inbox/${id}/read`);
  return response.data;
}

export async function deleteInboxMessage(id: number): Promise<{ success: boolean; message: string }> {
  const response = await apiClient.delete(`/admin/inbox/${id}`);
  return response.data;
}

export default apiClient;


