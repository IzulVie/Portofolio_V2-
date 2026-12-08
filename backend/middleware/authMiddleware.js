/**
 * JWT Authentication Middleware
 * Protects administrative routes and verifies bearer tokens.
 */

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Akses ditolak. Token otorisasi tidak ditemukan.'
      });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Akses ditolak. Format token tidak valid.'
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('[authMiddleware] FATAL: JWT_SECRET environment variable is not defined.');
      return res.status(500).json({
        success: false,
        message: 'Konfigurasi server tidak lengkap. Harap hubungi administrator.'
      });
    }
    const decoded = jwt.verify(token, secret);

    // Attach decoded user information to request object
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Sesi telah kedaluwarsa. Silakan masuk kembali.'
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Token otorisasi tidak valid atau telah dimanipulasi.'
    });
  }
};

module.exports = authMiddleware;
