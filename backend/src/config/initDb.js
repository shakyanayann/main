import pool from './db.js';

export async function initializeDatabase() {
  try {
    console.log('🗄️ Initializing database...');

    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        firstname VARCHAR(50) NOT NULL,
        lastname VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        phone VARCHAR(20),
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Users table created/verified');

    // Create admin login table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS login (
        id INT AUTO_INCREMENT PRIMARY KEY,
        Admin_Name VARCHAR(50) UNIQUE NOT NULL,
        Admin_Password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Admin login table created/verified');

    // Create reservations table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS reservations (
        ID INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        address TEXT,
        email VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        rev_date DATE NOT NULL,
        rev_time TIME NOT NULL,
        hours INT NOT NULL DEFAULT 1,
        price DECIMAL(10,2) DEFAULT 0.00,
        status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Reservations table created/verified');

    // Insert default admin user if not exists
    const [adminExists] = await pool.query('SELECT * FROM login WHERE Admin_Name = ?', ['admin']);
    if (adminExists.length === 0) {
      const bcrypt = await import('bcrypt');
      const hashedPassword = await bcrypt.default.hash('admin123', 10);
      await pool.query(
        'INSERT INTO login (Admin_Name, Admin_Password) VALUES (?, ?)',
        ['admin', hashedPassword]
      );
      console.log('✅ Default admin user created (username: admin, password: admin123)');
    }

    // Insert sample user if not exists
    const [userExists] = await pool.query('SELECT * FROM users WHERE username = ?', ['testuser']);
    if (userExists.length === 0) {
      const bcrypt = await import('bcrypt');
      const hashedPassword = await bcrypt.default.hash('password123', 10);
      await pool.query(
        'INSERT INTO users (firstname, lastname, email, phone, username, password, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
        ['Test', 'User', 'test@example.com', '1234567890', 'testuser', hashedPassword, '123 Test Street']
      );
      console.log('✅ Sample user created (username: testuser, password: password123)');
    }

    // Insert sample reservation if not exists
    const [reservationExists] = await pool.query('SELECT * FROM reservations LIMIT 1');
    if (reservationExists.length === 0) {
      await pool.query(
        'INSERT INTO reservations (name, address, email, phone, rev_date, rev_time, hours, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        ['John Doe', '456 Main Street', 'john@example.com', '9876543210', '2024-01-15', '14:00:00', 2, 50.00]
      );
      console.log('✅ Sample reservation created');
    }

    console.log('🎉 Database initialization completed successfully!');
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    throw error;
  }
}

export async function checkDatabaseConnection() {
  try {
    const [rows] = await pool.query('SELECT 1 as test');
    console.log('✅ Database connection successful');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    throw error;
  }
} 