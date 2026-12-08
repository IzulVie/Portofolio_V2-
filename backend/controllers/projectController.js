/**
 * Project Controller
 * Manages Layer 2 Featured Projects and Modal Details.
 */

const fs = require('fs');
const path = require('path');
const { query } = require('../config/db');

// Safe file deletion helper to prevent Path Traversal
const safeDeleteUploadFile = (relativeUploadPath) => {
  if (!relativeUploadPath || typeof relativeUploadPath !== 'string') return;
  if (!relativeUploadPath.startsWith('/uploads/')) return;

  const uploadsDir = path.resolve(__dirname, '../uploads');
  // Strip leading /uploads/ and normalize
  const sanitizedSubPath = relativeUploadPath.replace(/^\/uploads\//, '');
  const targetPath = path.resolve(uploadsDir, sanitizedSubPath);

  // Strictly verify targetPath is inside uploadsDir
  if (targetPath.startsWith(uploadsDir + path.sep) && fs.existsSync(targetPath)) {
    try {
      fs.unlinkSync(targetPath);
    } catch (err) {
      console.warn(`[SafeDelete] Could not delete file: ${targetPath}`, err.message);
    }
  }
};

// Helper to sanitize tech stack into JSON string
const formatTechStack = (techStack) => {
  if (!techStack) return '[]';
  if (Array.isArray(techStack)) return JSON.stringify(techStack);
  if (typeof techStack === 'string') {
    try {
      const parsed = JSON.parse(techStack);
      if (Array.isArray(parsed)) return JSON.stringify(parsed);
      return JSON.stringify([techStack]);
    } catch {
      // Split comma separated string if applicable
      return JSON.stringify(
        techStack
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      );
    }
  }
  return '[]';
};

// Helper to normalize tech_stack field when reading from database
const parseProjectRow = (row) => {
  if (!row) return null;
  let techStack = row.tech_stack;
  if (typeof techStack === 'string') {
    try {
      techStack = JSON.parse(techStack);
    } catch {
      techStack = [];
    }
  }
  return {
    ...row,
    tech_stack: techStack
  };
};

// Validate external URL uses http: or https: (prevents javascript:/data: Stored XSS)
const isValidHttpUrl = (value) => {
  if (!value || typeof value !== 'string') return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

// Validate image_url allows local /uploads/ path or http(s) URL
const isValidImageUrl = (value) => {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.startsWith('/uploads/')) return true;
  return isValidHttpUrl(trimmed);
};

// Helper to generate URL slug
const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

/**
 * GET /api/projects
 * Public endpoint to fetch all featured projects.
 */
const getProjects = async (req, res, next) => {
  try {
    const rows = await query('SELECT * FROM projects ORDER BY display_order ASC, id ASC');
    const projects = rows.map(parseProjectRow);

    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/projects/:idOrSlug
 * Public endpoint to fetch a single project by ID or slug.
 */
const getProjectByIdOrSlug = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    let sql, param;

    if (!isNaN(idOrSlug)) {
      sql = 'SELECT * FROM projects WHERE id = ? LIMIT 1';
      param = parseInt(idOrSlug, 10);
    } else {
      sql = 'SELECT * FROM projects WHERE slug = ? LIMIT 1';
      param = idOrSlug.trim();
    }

    const rows = await query(sql, [param]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Proyek tidak ditemukan.'
      });
    }

    return res.status(200).json({
      success: true,
      data: parseProjectRow(rows[0])
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/projects
 * Protected endpoint to create a new project.
 */
const createProject = async (req, res, next) => {
  try {
    const {
      title,
      slug,
      category,
      description,
      tech_stack,
      live_demo_url,
      github_url,
      display_order
    } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        success: false,
        message: 'Judul, kategori, dan deskripsi proyek wajib diisi.'
      });
    }

    // Determine image URL
    let imageUrl = req.body.image_url ? req.body.image_url.trim() : '';
    if (req.file) {
      imageUrl = `/uploads/projects/${req.file.filename}`;
    } else if (imageUrl && !isValidImageUrl(imageUrl)) {
      return res.status(400).json({
        success: false,
        message: 'URL gambar harus menggunakan protokol http://, https://, atau path /uploads/.'
      });
    }

    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: 'Gambar thumbnail proyek wajib diunggah atau disediakan.'
      });
    }

    if (live_demo_url && live_demo_url.trim() && !isValidHttpUrl(live_demo_url)) {
      return res.status(400).json({
        success: false,
        message: 'URL Live Demo harus diawali dengan http:// atau https://.'
      });
    }

    if (github_url && github_url.trim() && !isValidHttpUrl(github_url)) {
      return res.status(400).json({
        success: false,
        message: 'URL GitHub harus diawali dengan http:// atau https://.'
      });
    }

    // Generate or clean slug
    const finalSlug = slug ? slugify(slug) : slugify(title);

    // Check slug uniqueness
    const existing = await query('SELECT id FROM projects WHERE slug = ? LIMIT 1', [finalSlug]);
    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Slug '${finalSlug}' sudah digunakan. Harap gunakan slug unik.`
      });
    }

    const jsonTechStack = formatTechStack(tech_stack);

    const insertSql = `
      INSERT INTO projects (title, slug, category, image_url, description, tech_stack, live_demo_url, github_url, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      title.trim(),
      finalSlug,
      category.trim(),
      imageUrl,
      description.trim(),
      jsonTechStack,
      live_demo_url ? live_demo_url.trim() : null,
      github_url ? github_url.trim() : null,
      parseInt(display_order || 0, 10)
    ];

    const result = await query(insertSql, params);
    const created = await query('SELECT * FROM projects WHERE id = ?', [result.insertId]);

    return res.status(201).json({
      success: true,
      message: 'Proyek berhasil ditambahkan.',
      data: parseProjectRow(created[0])
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/projects/:id
 * Protected endpoint to update an existing project.
 */
const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM projects WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Proyek yang ingin diperbarui tidak ditemukan.'
      });
    }

    const currentProject = existing[0];
    const {
      title,
      slug,
      category,
      description,
      tech_stack,
      live_demo_url,
      github_url,
      display_order
    } = req.body;

    let imageUrl = currentProject.image_url;
    if (req.file) {
      imageUrl = `/uploads/projects/${req.file.filename}`;

      // Safely clean up old image if stored in uploads
      if (currentProject.image_url) {
        safeDeleteUploadFile(currentProject.image_url);
      }
    } else if (req.body.image_url) {
      if (!isValidImageUrl(req.body.image_url)) {
        return res.status(400).json({
          success: false,
          message: 'URL gambar harus menggunakan protokol http://, https://, atau path /uploads/.'
        });
      }
      imageUrl = req.body.image_url.trim();
    }

    if (live_demo_url && live_demo_url.trim() && !isValidHttpUrl(live_demo_url)) {
      return res.status(400).json({
        success: false,
        message: 'URL Live Demo harus diawali dengan http:// atau https://.'
      });
    }

    if (github_url && github_url.trim() && !isValidHttpUrl(github_url)) {
      return res.status(400).json({
        success: false,
        message: 'URL GitHub harus diawali dengan http:// atau https://.'
      });
    }

    // Slug check if changed
    let finalSlug = currentProject.slug;
    if (slug && slugify(slug) !== currentProject.slug) {
      finalSlug = slugify(slug);
      const slugCheck = await query('SELECT id FROM projects WHERE slug = ? AND id != ? LIMIT 1', [
        finalSlug,
        id
      ]);
      if (slugCheck.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Slug '${finalSlug}' sudah dipakai oleh proyek lain.`
        });
      }
    } else if (title && !slug) {
      finalSlug = slugify(title);
    }

    const jsonTechStack = tech_stack !== undefined ? formatTechStack(tech_stack) : currentProject.tech_stack;

    const updateSql = `
      UPDATE projects SET
        title = ?,
        slug = ?,
        category = ?,
        image_url = ?,
        description = ?,
        tech_stack = ?,
        live_demo_url = ?,
        github_url = ?,
        display_order = ?
      WHERE id = ?
    `;

    const params = [
      title ? title.trim() : currentProject.title,
      finalSlug,
      category ? category.trim() : currentProject.category,
      imageUrl,
      description ? description.trim() : currentProject.description,
      jsonTechStack,
      live_demo_url !== undefined ? (live_demo_url ? live_demo_url.trim() : null) : currentProject.live_demo_url,
      github_url !== undefined ? (github_url ? github_url.trim() : null) : currentProject.github_url,
      display_order !== undefined ? parseInt(display_order, 10) : currentProject.display_order,
      id
    ];

    await query(updateSql, params);
    const updated = await query('SELECT * FROM projects WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Proyek berhasil diperbarui.',
      data: parseProjectRow(updated[0])
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/projects/:id
 * Protected endpoint to delete a project.
 */
const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM projects WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Proyek tidak ditemukan.'
      });
    }

    const project = existing[0];

    // Safely delete image file if exists in uploads
    if (project.image_url) {
      safeDeleteUploadFile(project.image_url);
    }

    await query('DELETE FROM projects WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Proyek berhasil dihapus.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject
};
