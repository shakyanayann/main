import pool from '../config/db';

export async function getAll() {
  const [rows] = await pool.query('SELECT * FROM users');
  return rows;
};

export async function create(user) {
  const { firstname, lastname, email, phone, username, password, address } = user;
  const [result] = await pool.query(
    'INSERT INTO users (firstname, lastname, email, phone, username, password, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [firstname, lastname, email, phone, username, password, address]
  );
  return result.insertId;
};

export async function update(id, user) {
  const { firstname, lastname, email, phone, username, password, address } = user;
  const [result] = await pool.query(
    'UPDATE users SET firstname=?, lastname=?, email=?, phone=?, username=?, password=?, address=? WHERE id=?',
    [firstname, lastname, email, phone, username, password, address, id]
  );
  return result.affectedRows;
};

exports.delete = async (id) => {
  const [result] = await pool.query('DELETE FROM users WHERE id=?', [id]);
  return result.affectedRows;
};
