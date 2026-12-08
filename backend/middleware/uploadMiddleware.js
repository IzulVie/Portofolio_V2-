/**
 * Multer Upload Middleware
 * Handles file uploads, image validation, size limitations, and unique naming.
 */

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Storage configuration with dynamic folder routing
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadSubfolder = 'uploads';

    // Route files based on request route or field name
    if (req.baseUrl.includes('projects') || req.path.includes('projects')) {
      uploadSubfolder = path.join('uploads', 'projects');
    } else if (req.baseUrl.includes('experiences') || req.path.includes('experiences')) {
      uploadSubfolder = path.join('uploads', 'experiences');
    }

    const fullPath = path.resolve(__dirname, '..', uploadSubfolder);

    // Ensure directory exists
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }

    cb(null, fullPath);
  },
  filename: (req, file, cb) => {
    // Generate clean unique filename: originalname-cleaned-timestamp-random.ext
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBaseName = path
      .basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 40);

    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${cleanBaseName}-${uniqueSuffix}${ext}`);
  }
});

// File filter: safe raster image mime-types & extensions only (disallow SVG to prevent Stored XSS)
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif'
  ];
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  const ext = path.extname(file.originalname || '').toLowerCase();

  if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        'Format berkas tidak didukung! Harap unggah gambar bertipe JPG, PNG, WEBP, atau GIF.'
      ),
      false
    );
  }
};

// Multer upload instance
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB max
  }
});

module.exports = upload;
