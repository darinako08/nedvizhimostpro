const express = require('express');
const pool = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Получить профиль пользователя
router.get('/profile', authenticate, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, username, email, phone, role, created_at FROM users WHERE id = $1',
      [req.userId]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Обновить профиль
router.put('/profile', authenticate, async (req, res) => {
  const { phone } = req.body;
  try {
    await pool.query('UPDATE users SET phone = $1 WHERE id = $2', [phone, req.userId]);
    res.json({ message: 'Профиль обновлен' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Получить объявления пользователя (с фотографиями)
router.get('/properties', authenticate, async (req, res) => {
  try {
    console.log('Fetching properties for user:', req.userId);
    
    // Получаем объявления пользователя
    const result = await pool.query(`
      SELECT p.*, u.username as owner_name
      FROM properties p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id = $1
      ORDER BY p.created_at DESC
    `, [req.userId]);
    
    console.log('Found properties:', result.rows.length);
    
    // Добавляем фотографии к каждому объявлению
    const properties = [];
    for (const prop of result.rows) {
      const mediaResult = await pool.query(`
        SELECT file_url FROM property_media 
        WHERE property_id = $1 AND file_type = 'photo' 
        ORDER BY file_order ASC 
        LIMIT 1
      `, [prop.id]);
      
      console.log(`Property ${prop.id} - media found:`, mediaResult.rows.length);
      
      properties.push({
        ...prop,
        preview_image: mediaResult.rows[0]?.file_url || prop.image || null
      });
    }
    
    res.json(properties);
  } catch (error) {
    console.error('Error fetching user properties:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;