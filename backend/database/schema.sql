-- =============================================================================
-- DATABASE SCHEMA: portfolio_db
-- Portfolio Full-Stack (React + Express + MySQL)
-- Standards: utf8mb4_unicode_ci, InnoDB, Indexed Order Lookups
-- =============================================================================

CREATE DATABASE IF NOT EXISTS portfolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portfolio_db;

-- -----------------------------------------------------------------------------
-- 1. TABEL ADMIN USERS
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_users_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. TABEL PROFIL & METRIK HERO (LAYER 1)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS profile_metrics;
CREATE TABLE profile_metrics (
    id INT PRIMARY KEY DEFAULT 1,
    full_name VARCHAR(100) NOT NULL,
    headline_role VARCHAR(150) NOT NULL,
    short_bio TEXT NOT NULL,
    years_exp INT DEFAULT 0,
    projects_completed INT DEFAULT 0,
    happy_clients INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. TABEL PROYEK UNGGULAN (LAYER 2)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS projects;
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    category VARCHAR(100) NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    tech_stack JSON NOT NULL,
    live_demo_url VARCHAR(255) NULL,
    github_url VARCHAR(255) NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_projects_display_order (display_order ASC),
    INDEX idx_projects_category (category),
    INDEX idx_projects_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 4. TABEL RIWAYAT EDUKASI & PENGALAMAN MAGANG (LAYER 3)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS experiences;
CREATE TABLE experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('education', 'internship', 'certification') NOT NULL,
    title VARCHAR(150) NOT NULL,
    institution VARCHAR(150) NOT NULL,
    period VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    preview_image_url VARCHAR(255) NULL,
    display_order INT DEFAULT 0,
    INDEX idx_experiences_type_order (type, display_order ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 5. TABEL KEAHLIAN & TECH STACKS (LAYER 3)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS tech_stacks;
CREATE TABLE tech_stacks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    category VARCHAR(50) NOT NULL,
    icon_url VARCHAR(255) NULL,
    display_order INT DEFAULT 0,
    INDEX idx_tech_stacks_category_order (category, display_order ASC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 6. TABEL LOG PESAN MASUK (LAYER 4)
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS inbox_messages;
CREATE TABLE inbox_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_name VARCHAR(100) NOT NULL,
    sender_email VARCHAR(150) NOT NULL,
    subject VARCHAR(150) NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_inbox_created (created_at DESC),
    INDEX idx_inbox_is_read (is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- SEED DATA AWAL (DUMMY DATA PRODUKSI)
-- =============================================================================

-- Buat akun admin pertama secara manual atau via skrip CLI dengan hash bcrypt yang kuat:
-- INSERT INTO users (username, password) VALUES ('admin', '<BCRYPT_HASH>');

-- Seed Profil & Metrik Hero (Layer 1)
INSERT INTO profile_metrics (id, full_name, headline_role, short_bio, years_exp, projects_completed, happy_clients) VALUES
(
    1,
    'Muhammad Zulfikar',
    'Full-Stack Developer & Data Analyst',
    'Lulusan S1 Sistem Informasi yang berfokus pada pengembangan aplikasi web end-to-end dan analisis data terstruktur. Menggabungkan arsitektur sistem yang skalabel dengan pengolahan data akurat untuk menghasilkan solusi digital yang berdampak.',
    3,
    18,
    14
)
ON DUPLICATE KEY UPDATE 
    full_name = VALUES(full_name),
    headline_role = VALUES(headline_role),
    short_bio = VALUES(short_bio),
    years_exp = VALUES(years_exp),
    projects_completed = VALUES(projects_completed),
    happy_clients = VALUES(happy_clients);

-- Seed Proyek Unggulan (Layer 2)
INSERT INTO projects (title, slug, category, image_url, description, tech_stack, live_demo_url, github_url, display_order) VALUES
(
    'Aetheria Interactive Studio',
    'aetheria-interactive-studio',
    'Creative Web & 3D Experience',
    '/uploads/projects/aetheria-preview.webp',
    'Platform showcase digital interaktif dengan integrasi Three.js dan GSAP ScrollTrigger. Menghadirkan visualisasi spasial 60fps dengan navigasi non-linear dan micro-interactions halus.',
    '["React", "Three.js", "GSAP", "Tailwind CSS", "Vite"]',
    'https://aetheria.example.com',
    'https://github.com/example/aetheria-studio',
    1
),
(
    'Nexus Flow Agentic OS',
    'nexus-flow-agentic-os',
    'Full-Stack SaaS Platform',
    '/uploads/projects/nexus-flow-preview.webp',
    'Dashboard automasi orkestrasi workflow AI agen dengan antarmuka grafis drag-and-drop node. Dilengkapi sistem autentikasi JWT terpusat, rate-limiting, dan koneksi realtime WebSocket.',
    '["React", "Node.js", "Express", "MySQL", "Tailwind CSS", "Socket.io"]',
    'https://nexusflow.example.com',
    'https://github.com/example/nexus-flow-os',
    2
),
(
    'Kroma Design System',
    'kroma-design-system',
    'UI Kit & Component Architecture',
    '/uploads/projects/kroma-design-preview.webp',
    'Sistem desain modular enterprise dengan 40+ komponen aksesibel berstandar WCAG AA, dukungan mode gelap/terang adaptif, dan dokumentasi interaktif berbasis Storybook.',
    '["TypeScript", "React", "Tailwind CSS", "Storybook", "Radix UI"]',
    'https://kroma-ui.example.com',
    'https://github.com/example/kroma-design-system',
    3
),
(
    'OmniPay HyperLedger',
    'omnipay-hyperledger',
    'Fintech Core Dashboard',
    '/uploads/projects/omnipay-preview.webp',
    'Sistem monitoring transaksi keuangan bervolume tinggi dengan audit log tamper-proof, visualisasi analitik chart interaktif, serta manajemen multi-rekening instan.',
    '["React", "Node.js", "Express", "MySQL", "Chart.js", "JWT"]',
    'https://omnipay.example.com',
    'https://github.com/example/omnipay-ledger',
    4
),
(
    'Vanguard Cyber Sentinel',
    'vanguard-cyber-sentinel',
    'AI Threat Intelligence & SecOps',
    '/uploads/projects/vanguard-preview.webp',
    'Platform deteksi anomali siber bertenaga AI dengan visualisasi graf topologi jaringan real-time, mitigasi serangan otomatis, dan telemetri terenkripsi.',
    '["TypeScript", "React", "FastAPI", "Three.js", "Tailwind CSS"]',
    'https://vanguard-sec.example.com',
    'https://github.com/example/vanguard-sentinel',
    5
),
(
    'PulseHealth BioMetric AI',
    'pulsehealth-biometric-ai',
    'Healthcare Intelligence Platform',
    '/uploads/projects/pulsehealth-preview.webp',
    'Platform telemetri kesehatan prediktif berbasis IoT dan deep learning. Menghubungkan visualisasi gelombang EKG real-time dengan analisis vitalitas preventif berakurasi tinggi.',
    '["React", "TypeScript", "Python", "FastAPI", "Chart.js", "WebSockets"]',
    'https://pulsehealth.example.com',
    'https://github.com/example/pulsehealth-ai',
    6
),
(
    'Aura Spatial Audio Lab',
    'aura-spatial-audio-lab',
    'Interactive Audio & Sound Synthesis',
    '/uploads/projects/aura-audio-preview.webp',
    'Aplikasi workstation audio digital (DAW) berbasis peramban dengan sintesis modular WebAudio API, graf visualisasi spektrum frekuensi 3D, dan audio spasial surround.',
    '["React", "WebAudio API", "Canvas API", "TypeScript", "Tailwind CSS"]',
    'https://aura-audio.example.com',
    'https://github.com/example/aura-spatial-audio',
    7
),
(
    'Zenith Cloud Mesh Engine',
    'zenith-cloud-mesh-engine',
    'Distributed Cloud Infrastructure',
    '/uploads/projects/zenith-mesh-preview.webp',
    'Sistem orkestrasi microservices multi-region dengan pemetaan latensi global, routing traffic dinamis, dan failover otomatis berbasis health check cerdas.',
    '["Go", "React", "Docker", "Kubernetes", "gRPC", "Tailwind CSS"]',
    'https://zenith-cloud.example.com',
    'https://github.com/example/zenith-cloud-engine',
    8
),
(
    'Chronos Time-Series Matrix',
    'chronos-timeseries-matrix',
    'High-Throughput Analytics SaaS',
    '/uploads/projects/chronos-preview.webp',
    'Mesin agregasi analitik streaming jutaan event per detik. Dilengkapi candlestick real-time, pemindaian volatilitas kuantitatif, dan ekspor data audit instan.',
    '["React", "TypeScript", "Node.js", "Apache Kafka", "PostgreSQL", "Tailwind CSS"]',
    'https://chronos.example.com',
    'https://github.com/example/chronos-matrix',
    9
),
(
    'Mirage Neural Creative Canvas',
    'mirage-neural-creative-canvas',
    'Generative AI & Shader Sandbox',
    '/uploads/projects/mirage-preview.webp',
    'Studio eksplorasi visual generatif berbasis neural style synthesis dan custom GLSL fragment shaders. Memungkinkan desainer meracik tekstur prosedural secara real-time.',
    '["React", "Three.js", "GLSL", "WebGPU", "TypeScript", "Tailwind CSS"]',
    'https://mirage-canvas.example.com',
    'https://github.com/example/mirage-neural-canvas',
    10
);

-- Seed Riwayat Edukasi, Pengalaman Magang & Sertifikasi (Layer 3)
INSERT INTO experiences (type, title, institution, period, description, preview_image_url, display_order) VALUES
(
    'education',
    'S1 Sistem Informasi (S.Kom)',
    'Fakultas Ilmu Komputer & Teknologi Informasi',
    '2022 – Nov 2026',
    'Lulus dengan IPK 3.69. Menyusun skripsi "Implementasi Sistem Informasi Arsip Digital Berbasis Web pada BPKD Jakarta Pusat", berfokus pada rekayasa perangkat lunak full-stack, arsitektur database MySQL, dan analisis data sistem.',
    '/uploads/experiences/edu-campus.webp',
    1
),
(
    'internship',
    'Full-Stack Web Developer Intern',
    'BPKD Jakarta Pusat',
    '2024 – 2025',
    'Mengembangkan sistem informasi arsip digital berbasis web (P_Arsip_BPKD) dan sistem SIMBA untuk digitalisasi pengelolaan dokumen serta optimasi query database MySQL.',
    '/uploads/experiences/intern-bpkd.webp',
    2
),
(
    'certification',
    'Sertifikasi Kompetensi BNSP',
    'Badan Nasional Sertifikasi Profesi (BNSP)',
    '2026',
    'Lulus uji kompetensi profesi nasional di bidang rekayasa perangkat lunak, perancangan arsitektur sistem informasi, dan manajemen basis data.',
    '/uploads/experiences/cert-bnsp.webp',
    3
);

-- Seed Keahlian & Tools (Layer 3)
INSERT INTO tech_stacks (name, category, icon_url, display_order) VALUES
-- Frontend
('React.js', 'Frontend', 'react', 1),
('TypeScript', 'Frontend', 'typescript', 2),
('Tailwind CSS', 'Frontend', 'tailwind', 3),
('GSAP & ScrollTrigger', 'Frontend', 'gsap', 4),
('Framer Motion', 'Frontend', 'framer', 5),
('Vite', 'Frontend', 'vite', 6),

-- Backend & Database
('Node.js', 'Backend', 'nodejs', 7),
('Express.js', 'Backend', 'express', 8),
('MySQL', 'Database', 'mysql', 9),
('REST API Architecture', 'Backend', 'api', 10),
('JWT Authentication', 'Security', 'jwt', 11),

-- Tools & Workflow
('Git & GitHub', 'Tools', 'git', 12),
('Postman', 'Tools', 'postman', 13),
('Figma', 'UI/UX', 'figma', 14);

-- Seed Inbox Messages (Layer 4)
INSERT INTO inbox_messages (sender_name, sender_email, subject, message, is_read) VALUES
(
    'Alexander Wright',
    'alexander@wrightcreative.studio',
    'Kolaborasi Proyek Website Agency',
    'Halo Zulfikar, kami sangat terkesan dengan portofolio dan interaksi gerak yang Anda bangun. Kami memiliki proyek web interaktif untuk brand fashion dan ingin mengajak Anda berkolaborasi.',
    FALSE
),
(
    'Siti Rahmawati',
    'siti.rahma@digitalsolusi.id',
    'Penawaran Full-Stack Engineer',
    'Selamat siang, kami sedang mencari talent untuk pengembangan sistem backend dan dashboard internal berbasis React & Node.js. Apakah saat ini Anda terbuka untuk freelance/project-based?',
    TRUE
);
