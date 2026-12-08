/**
 * Contact & Inbox Controller
 * Manages Layer 4 Visitor Contact Inquiries and Admin Inbox Management.
 */

const { query } = require('../config/db');

// Basic email format validator regex
const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

/**
 * POST /api/contact
 * Public endpoint for visitors to send a message.
 */
const submitMessage = async (req, res, next) => {
  try {
    const { sender_name, sender_email, subject, message } = req.body;

    if (
      typeof sender_name !== 'string' ||
      typeof sender_email !== 'string' ||
      typeof message !== 'string' ||
      !sender_name.trim() ||
      !sender_email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Nama, alamat email, dan isi pesan wajib diisi.'
      });
    }

    const trimmedName = sender_name.trim();
    const trimmedEmail = sender_email.trim().toLowerCase();
    const trimmedSubject = typeof subject === 'string' && subject.trim() ? subject.trim() : null;
    const trimmedMessage = message.trim();

    if (trimmedName.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Nama pengirim maksimal 100 karakter.'
      });
    }

    if (trimmedEmail.length > 150 || !isValidEmail(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Format alamat email tidak valid atau melebihi 150 karakter.'
      });
    }

    if (trimmedSubject && trimmedSubject.length > 150) {
      return res.status(400).json({
        success: false,
        message: 'Subjek pesan maksimal 150 karakter.'
      });
    }

    if (trimmedMessage.length > 5000) {
      return res.status(400).json({
        success: false,
        message: 'Isi pesan maksimal 5000 karakter.'
      });
    }

    const sql = `
      INSERT INTO inbox_messages (sender_name, sender_email, subject, message, is_read)
      VALUES (?, ?, ?, ?, FALSE)
    `;

    const params = [
      trimmedName,
      trimmedEmail,
      trimmedSubject,
      trimmedMessage
    ];

    const result = await query(sql, params);

    return res.status(201).json({
      success: true,
      message: 'Pesan Anda berhasil terkirim! Terima kasih telah menghubungi.',
      data: {
        id: result.insertId,
        created_at: new Date()
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/inbox
 * Protected endpoint to fetch all inbox messages.
 */
const getInboxMessages = async (req, res, next) => {
  try {
    const rows = await query('SELECT * FROM inbox_messages ORDER BY created_at DESC');
    const unreadCount = rows.filter((msg) => !msg.is_read).length;

    return res.status(200).json({
      success: true,
      count: rows.length,
      unreadCount,
      data: rows
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/admin/inbox/:id/read
 * Protected endpoint to mark a message as read.
 */
const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT id FROM inbox_messages WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pesan tidak ditemukan.'
      });
    }

    await query('UPDATE inbox_messages SET is_read = TRUE WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Pesan ditandai sebagai sudah dibaca.'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/inbox/:id
 * Protected endpoint to delete an inbox message.
 */
const deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await query('SELECT id FROM inbox_messages WHERE id = ? LIMIT 1', [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pesan tidak ditemukan.'
      });
    }

    await query('DELETE FROM inbox_messages WHERE id = ?', [id]);

    return res.status(200).json({
      success: true,
      message: 'Pesan berhasil dihapus.'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitMessage,
  getInboxMessages,
  markAsRead,
  deleteMessage
};
