/**
 * Profile Controller
 * Manages Layer 1 Hero Profile and Counter Metrics.
 */

const { query } = require('../config/db');

/**
 * GET /api/profile
 * Public endpoint to fetch profile data and counter metrics.
 */
const getProfile = async (req, res, next) => {
  try {
    const rows = await query('SELECT * FROM profile_metrics WHERE id = 1 LIMIT 1');

    if (rows.length === 0) {
      // Default fallback if table is empty
      const defaultProfile = {
        id: 1,
        full_name: 'Muhammad Zulfikar',
        headline_role: 'Full-Stack Developer & Data Analyst',
        short_bio: 'Lulusan S1 Sistem Informasi yang berfokus pada pengembangan aplikasi web end-to-end dan analisis data terstruktur. Menggabungkan arsitektur sistem yang skalabel dengan pengolahan data akurat untuk menghasilkan solusi digital yang berdampak.',
        years_exp: 3,
        projects_completed: 18,
        happy_clients: 14
      };
      return res.status(200).json({
        success: true,
        data: defaultProfile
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
 * PUT /api/admin/profile
 * Protected endpoint to update profile identity and metrics.
 */
const updateProfile = async (req, res, next) => {
  try {
    const {
      full_name,
      headline_role,
      short_bio,
      years_exp,
      projects_completed,
      happy_clients
    } = req.body;

    if (!full_name || !headline_role || !short_bio) {
      return res.status(400).json({
        success: false,
        message: 'Nama lengkap, peranan, dan ringkasan bio wajib diisi.'
      });
    }

    const sql = `
      INSERT INTO profile_metrics (id, full_name, headline_role, short_bio, years_exp, projects_completed, happy_clients)
      VALUES (1, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        full_name = VALUES(full_name),
        headline_role = VALUES(headline_role),
        short_bio = VALUES(short_bio),
        years_exp = VALUES(years_exp),
        projects_completed = VALUES(projects_completed),
        happy_clients = VALUES(happy_clients)
    `;

    const params = [
      full_name.trim(),
      headline_role.trim(),
      short_bio.trim(),
      parseInt(years_exp || 0, 10),
      parseInt(projects_completed || 0, 10),
      parseInt(happy_clients || 0, 10)
    ];

    await query(sql, params);

    const updated = await query('SELECT * FROM profile_metrics WHERE id = 1 LIMIT 1');

    return res.status(200).json({
      success: true,
      message: 'Profil dan metrik berhasil diperbarui.',
      data: updated[0]
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile
};
