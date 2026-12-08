/**
 * Tech Stack Controller
 * Manages Layer 3 Skills, Tools, and Framework Badges.
 */

const { query } = require('../config/db');

/**
 * GET /api/tech-stacks
 * Public endpoint to fetch all technology stacks and tools.
 */
const getTechStacks = async (req, res, next) => {
  try {
    const rows = await query('SELECT * FROM tech_stacks ORDER BY display_order ASC, id ASC');

    // Grouping by category optionally if requested via query ?grouped=true
    if (req.query.grouped === 'true') {
      const grouped = rows.reduce((acc, curr) => {
        const cat = curr.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(curr);
        return acc;
      }, {});

      return res.status(200).json({
        success: true,
        data: grouped
      });
    }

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
 * POST /api/admin/tech-stacks
 * Protected endpoint to add a new tech stack.
 */
const createTechStack = async (req, res, next) => {
  try {
    const { name, category, icon_url, display_order } = req.body;

    if (!name || !category) {
      return res.status(400).json({
        success: false,
        message: 'Nama teknologi dan kategori wajib diisi.'
      });
    }

    const sql = `
      INSERT INTO tech_stacks (name, category, icon_url, display_order)
      VALUES (?, ?, ?, ?)
    `;

    const params = [
      name.trim(),
      category.trim(),
      icon_url ? icon_url.trim() : null,
      parseInt(display_order || 0, 10)
    ];

    const result = await query(sql, params);
    const created = await query('SELECT * FROM tech_stacks WHERE id = ?', [result.insertId]);

    return res.status(201).json({
      success: true,
      message: 'Tech stack berhasil ditambahkan.',
      data: created[0]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/tech-stacks/:id
 * Protected endpoint to update a tech stack.
 */
const updateTechStack = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM tech_stacks WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tech stack tidak ditemukan.'
      });
    }

    const current = existing[0];
    const { name, category, icon_url, display_order } = req.body;

    const sql = `
      UPDATE tech_stacks SET
        name = ?,
        category = ?,
        icon_url = ?,
        display_order = ?
      WHERE id = ?
    `;

    const params = [
      name ? name.trim() : current.name,
      category ? category.trim() : current.category,
      icon_url !== undefined ? icon_url : current.icon_url,
      display_order !== undefined ? parseInt(display_order, 10) : current.display_order,
      id
    ];

    await query(sql, params);
    const updated = await query('SELECT * FROM tech_stacks WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Tech stack berhasil diperbarui.',
      data: updated[0]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/tech-stacks/:id
 * Protected endpoint to delete a tech stack.
 */
const deleteTechStack = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT * FROM tech_stacks WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tech stack tidak ditemukan.'
      });
    }

    await query('DELETE FROM tech_stacks WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Tech stack berhasil dihapus.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTechStacks,
  createTechStack,
  updateTechStack,
  deleteTechStack
};
