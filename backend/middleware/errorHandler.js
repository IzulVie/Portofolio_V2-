/**
 * Global Error Handler Middleware
 * Formats errors cleanly and handles Multer/Syntax exceptions.
 */

const multer = require('multer');

// 404 Route Not Found Handler
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Rute '${req.method} ${req.originalUrl}' tidak ditemukan pada server API.`
  });
};

// Global Error Handler
const errorHandler = (err, req, res, next) => {
  console.error(`[API Error] ${err.name || 'Error'}: ${err.message}`);

  // Handle Multer upload errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'Ukuran berkas melebihi batas maksimum 5MB.'
      });
    }
    return res.status(400).json({
      success: false,
      message: `Terjadi kesalahan saat mengunggah berkas: ${err.message}`
    });
  }

  // Handle JSON parse errors
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Format payload JSON tidak valid.'
    });
  }

  // Handle CORS origin rejection
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'Akses ditolak oleh kebijakan CORS.'
    });
  }

  // Handle custom validation or generic errors
  const statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  const isProduction = process.env.NODE_ENV === 'production';
  const safeMessage =
    statusCode >= 500 && isProduction
      ? 'Terjadi kesalahan internal pada server.'
      : err.message || 'Terjadi kesalahan internal pada server.';

  res.status(statusCode).json({
    success: false,
    message: safeMessage,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};
