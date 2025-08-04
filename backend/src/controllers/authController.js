import pool from '../config/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

// User login
export const userLogin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    if (rows.length !== 1) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
    // JWT secret should be in env variable in production
    const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ success: true, token, user: { id: user.id, username: user.username, email: user.email } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// Admin login
export const adminLogin = async (req, res) => {
  const { admin_name, admin_password } = req.body;
  try {
    const [rows] = await pool.query(
      'SELECT * FROM login WHERE Admin_Name = ?',
      [admin_name]
    );
    if (rows.length !== 1) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
    const admin = rows[0];
    const valid = await bcrypt.compare(admin_password, admin.Admin_Password);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
    const token = jwt.sign({ id: admin.id, admin_name: admin.Admin_Name, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ success: true, token, admin: { id: admin.id, admin_name: admin.Admin_Name } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};
