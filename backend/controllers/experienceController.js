/**
 * Experience Controller
 * Manages Layer 3 Education and Internship Tracks.
 */

const fs = require('fs');
const path = require('path');
const { query } = require('../config/db');

// Safe file deletion helper to prevent Path Traversal
const safeDeleteUploadFile = (relativeUploadPath) => {
  if (!relativeUploadPath || typeof relativeUploadPath !== 'string') return;
  if (!relativeUploadPath.startsWith('/uploads/')) return;

  const uploadsDir = path.resolve(__dirname, '../uploads');
  const sanitizedSubPath = relativeUploadPath.replace(/^\/uploads\//, '');
  const targetPath = path.resolve(uploadsDir, sanitizedSubPath);

  if (targetPath.startsWith(uploadsDir + path.sep) && fs.existsSync(targetPath)) {
    try {
      fs.unlinkSync(targetPath);
    } catch (err) {
      console.warn(`[SafeDelete] Could not delete file: ${targetPath}`, err.message);
    }
  }
};

/**
 * GET /api/experiences
 * Public endpoint to fetch education & internship history.
 * Supports optional ?type=education or ?type=internship filter.
 */
const getExperiences = async (req, res, next) => {
  try {
    const { type } = req.query;
    let sql = 'SELECT * FROM experiences';
    const params = [];

    if (type && ['education', 'internship', 'certification'].includes(type.toLowerCase())) {
      sql += ' WHERE type = ?';
      params.push(type.toLowerCase());
    }

    sql += ' ORDER BY display_order ASC, id ASC';

    const rows = await query(sql, params);

    return res.status(200).json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/experiences/:id
 * Public endpoint to fetch single experience entry.
 */
const getExperienceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rows = await query('SELECT * FROM experiences WHERE id = ? LIMIT 1', [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Data pengalaman/edukasi tidak ditemukan.'
      });
    }

    return res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/experiences
 * Protected endpoint to create an education or internship entry.
 */
const createExperience = async (req, res, next) => {
  try {
    const { type, title, institution, period, description, display_order } = req.body;

    if (!type || !title || !institution || !period || !description) {
      return res.status(400).json({
        success: false,
        message: 'Tipe (education/internship), judul, institusi, periode, dan deskripsi wajib diisi.'
      });
    }

    if (!['education', 'internship', 'certification'].includes(type.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Tipe harus berupa 'education', 'internship', atau 'certification'."
      });
    }

    let previewImageUrl = req.body.preview_image_url || null;
    if (req.file) {
      previewImageUrl = `/uploads/experiences/${req.file.filename}`;
    }

    const insertSql = `
      INSERT INTO experiences (type, title, institution, period, description, preview_image_url, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      type.toLowerCase(),
      title.trim(),
      institution.trim(),
      period.trim(),
      description.trim(),
      previewImageUrl,
      parseInt(display_order || 0, 10)
    ];

    const result = await query(insertSql, params);
    const created = await query('SELECT * FROM experiences WHERE id = ?', [result.insertId]);

    return res.status(201).json({
      success: true,
      message: 'Riwayat pengalaman berhasil ditambahkan.',
      data: created[0]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/experiences/:id
 * Protected endpoint to update an existing experience entry.
 */
const updateExperience = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM experiences WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Data riwayat tidak ditemukan.'
      });
    }

    const currentExp = existing[0];
    const { type, title, institution, period, description, display_order } = req.body;

    let previewImageUrl = currentExp.preview_image_url;
    if (req.file) {
      previewImageUrl = `/uploads/experiences/${req.file.filename}`;

      // Safely clean up previous file if exists in uploads
      if (currentExp.preview_image_url) {
        safeDeleteUploadFile(currentExp.preview_image_url);
      }
    } else if (req.body.preview_image_url !== undefined) {
      previewImageUrl = req.body.preview_image_url;
    }

    const updateSql = `
      UPDATE experiences SET
        type = ?,
        title = ?,
        institution = ?,
        period = ?,
        description = ?,
        preview_image_url = ?,
        display_order = ?
      WHERE id = ?
    `;

    const params = [
      type ? type.toLowerCase() : currentExp.type,
      title ? title.trim() : currentExp.title,
      institution ? institution.trim() : currentExp.institution,
      period ? period.trim() : currentExp.period,
      description ? description.trim() : currentExp.description,
      previewImageUrl,
      display_order !== undefined ? parseInt(display_order, 10) : currentExp.display_order,
      id
    ];

    await query(updateSql, params);
    const updated = await query('SELECT * FROM experiences WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Riwayat pengalaman berhasil diperbarui.',
      data: updated[0]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/experiences/:id
 * Protected endpoint to delete an experience entry.
 */
const deleteExperience = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM experiences WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Data riwayat tidak ditemukan.'
      });
    }

    const exp = existing[0];

    // Safely delete image file if exists in uploads
    if (exp.preview_image_url) {
      safeDeleteUploadFile(exp.preview_image_url);
    }

    await query('DELETE FROM experiences WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Riwayat pengalaman berhasil dihapus.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExperiences,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience
};
