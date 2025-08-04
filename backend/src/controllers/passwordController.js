import pool from '../config/db.js';

// Admin password reset (set new password)
export const adminReset = async (req, res) => {
  const { admin_name, new_password } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE login SET Admin_Password=? WHERE Admin_Name=?',
      [new_password, admin_name]
    );
    if (result.affectedRows === 1) {
      res.json({ success: true, message: 'Password updated successfully' });
    } else {
      res.status(404).json({ success: false, message: 'Admin not found' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error resetting password', error: err.message });
  }
};

// User password reset (set new password)
export const userReset = async (req, res) => {
  const { username, new_password } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE details SET password=? WHERE username=?',
      [new_password, username]
    );
    if (result.affectedRows === 1) {
      res.json({ success: true, message: 'Password updated successfully' });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error resetting password', error: err.message });
  }
};
