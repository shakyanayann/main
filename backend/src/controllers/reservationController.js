import pool from '../config/db.js';

// Get all reservations
export const getAllReservations = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM reservations');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching reservations', error: err.message });
  }
};

// Get reservation by id
export const getReservationById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM reservations WHERE ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching reservation', error: err.message });
  }
};

// Create a new reservation
export const createReservation = async (req, res) => {
  const { name, address, email, phone, rev_date, rev_time, hours, price } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO reservations (name, address, email, phone, rev_date, rev_time, hours, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, address, email, phone, rev_date, rev_time, hours, price]
    );
    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error creating reservation', error: err.message });
  }
};

// Update a reservation
export const updateReservation = async (req, res) => {
  const { id } = req.params;
  const { name, address, email, phone, rev_date, rev_time, hours, price } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE reservations SET name=?, address=?, email=?, phone=?, rev_date=?, rev_time=?, hours=?, price=? WHERE ID=?',
      [name, address, email, phone, rev_date, rev_time, hours, price, id]
    );
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error updating reservation', error: err.message });
  }
};

// Delete a reservation
export const deleteReservation = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM reservations WHERE ID=?', [id]);
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error deleting reservation', error: err.message });
  }
};
