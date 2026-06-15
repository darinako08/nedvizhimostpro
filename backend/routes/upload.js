const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { authenticate } = require('../middleware/auth');
const pool = require('../db');

const router = express.Router();

// Создаем папки
const uploadDir = path.join(__dirname, '../uploads');
const photosDir = path.join(uploadDir, 'photos');
const videosDir = path.join(uploadDir, 'videos');

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
if (!fs.existsSync(photosDir)) fs.mkdirSync(photosDir, { recursive: true });
if (!fs.existsSync(videosDir)) fs.mkdirSync(videosDir, { recursive: true });

// Настройка хранилища
const photoStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, photosDir),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
  }
});

const videoStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, videosDir),
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
  }
});

// Фильтры
const photoFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Только фото'), false);
};

const videoFilter = (req, file, cb) => {
  const allowed = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo'];
  allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Только видео'), false);
};

const uploadPhoto = multer({ storage: photoStorage, fileFilter: photoFilter, limits: { fileSize: 10 * 1024 * 1024 } });
const uploadVideo = multer({ storage: videoStorage, fileFilter: videoFilter, limits: { fileSize: 100 * 1024 * 1024 } });

// ========== ФОТО ==========
router.post('/photos/:propertyId', authenticate, uploadPhoto.array('photos', 10), async (req, res) => {
  try {
    const { propertyId } = req.params;
    const files = req.files;
    
    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'Файлы не загружены' });
    }
    
    const savedFiles = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileUrl = `/uploads/photos/${file.filename}`;
      
      const result = await pool.query(`
        INSERT INTO property_media (property_id, file_url, file_type, file_order)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `, [propertyId, fileUrl, 'photo', i]);
      
      savedFiles.push(result.rows[0]);
    }
    
    res.json({ message: 'Фото загружены', files: savedFiles });
  } catch (error) {
    console.error('Upload photos error:', error);
    res.status(500).json({ message: error.message });
  }
});

// ========== ВИДЕО (массив) ==========
router.post('/videos/:propertyId', authenticate, uploadVideo.array('videos', 5), async (req, res) => {
  try {
    const { propertyId } = req.params;
    const files = req.files;
    
    console.log('Uploading videos:', files?.length);
    
    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'Файлы не загружены' });
    }
    
    const savedFiles = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileUrl = `/uploads/videos/${file.filename}`;
      
      const result = await pool.query(`
        INSERT INTO property_media (property_id, file_url, file_type, file_order)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `, [propertyId, fileUrl, 'video', i]);
      
      savedFiles.push(result.rows[0]);
    }
    
    res.json({ message: 'Видео загружены', files: savedFiles });
  } catch (error) {
    console.error('Upload videos error:', error);
    res.status(500).json({ message: error.message });
  }
});

// ========== УДАЛЕНИЕ ==========
router.delete('/:type/:id', authenticate, async (req, res) => {
  try {
    const { type, id } = req.params;
    const result = await pool.query('SELECT file_url FROM property_media WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Файл не найден' });
    }
    
    const filePath = path.join(__dirname, '..', result.rows[0].file_url);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    
    await pool.query('DELETE FROM property_media WHERE id = $1', [id]);
    res.json({ message: 'Файл удален' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;