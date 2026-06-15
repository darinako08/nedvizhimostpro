const express = require('express');
const pool = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);
router.use(requireAdmin);

router.get('/stats', async (req, res) => {
  try {
    const users = await pool.query('SELECT COUNT(*) FROM users');
    const properties = await pool.query('SELECT COUNT(*) FROM properties');
    const pending = await pool.query("SELECT COUNT(*) FROM properties WHERE status = 'pending'");
    const active = await pool.query("SELECT COUNT(*) FROM properties WHERE status = 'active'");
    const newMessages = await pool.query("SELECT COUNT(*) FROM support_messages WHERE status = 'new'");
    
    res.json({
      users: parseInt(users.rows[0].count),
      properties: parseInt(properties.rows[0].count),
      pending: parseInt(pending.rows[0].count),
      active: parseInt(active.rows[0].count),
      newMessages: parseInt(newMessages.rows[0].count)
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/properties', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, u.username as owner_name, u.email as owner_email
      FROM properties p
      JOIN users u ON p.user_id = u.id
      ORDER BY p.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.put('/properties/:id/approve', async (req, res) => {
  try {
    console.log('Approving property:', req.params.id);
    const result = await pool.query("UPDATE properties SET status = 'active' WHERE id = $1 RETURNING *", [req.params.id]);
    console.log('Updated property:', result.rows[0]);
    res.json({ message: 'Объявление одобрено', property: result.rows[0] });
  } catch (error) {
    console.error('Approve error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.put('/properties/:id/reject', async (req, res) => {
  try {
    const { reason } = req.body;
    await pool.query("UPDATE properties SET status = 'rejected', rejection_reason = $1 WHERE id = $2", [reason, req.params.id]);
    res.json({ message: 'Объявление отклонено' });
  } catch (error) {
    console.error('Reject error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.delete('/properties/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM properties WHERE id = $1', [req.params.id]);
    res.json({ message: 'Объявление удалено' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, username, email, phone, role, is_blocked FROM users');
    res.json(result.rows);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.put('/users/:id/block', async (req, res) => {
  try {
    const { is_blocked } = req.body;
    await pool.query('UPDATE users SET is_blocked = $1 WHERE id = $2', [is_blocked, req.params.id]);
    res.json({ message: is_blocked ? 'Пользователь заблокирован' : 'Пользователь разблокирован' });
  } catch (error) {
    console.error('Block user error:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/support-messages', async (req, res) => {
  try {
    console.log('Fetching support messages...');
    const result = await pool.query(`
      SELECT * FROM support_messages 
      ORDER BY created_at DESC
    `);
    console.log(`Found ${result.rows.length} messages`);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching support messages:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/support-messages/status/:status', async (req, res) => {
  const { status } = req.params;
  try {
    const result = await pool.query(`
      SELECT * FROM support_messages 
      WHERE status = $1 
      ORDER BY created_at DESC
    `, [status]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching messages by status:', error);
    res.status(500).json({ message: error.message });
  }
});

router.put('/support-messages/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const validStatuses = ['new', 'read', 'in_progress', 'resolved'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Неверный статус' });
  }
  
  try {
    const result = await pool.query(`
      UPDATE support_messages 
      SET status = $1 
      WHERE id = $2 
      RETURNING *
    `, [status, id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Сообщение не найдено' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating message status:', error);
    res.status(500).json({ message: error.message });
  }
});

router.delete('/support-messages/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM support_messages WHERE id = $1 RETURNING id', [req.params.id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Сообщение не найдено' });
    }
    
    res.json({ message: 'Сообщение удалено' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ message: error.message });
  }
});

router.get('/support-messages-stats', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new,
        SUM(CASE WHEN status = 'read' THEN 1 ELSE 0 END) as read,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) as resolved
      FROM support_messages
    `);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching messages stats:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;