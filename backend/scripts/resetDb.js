import pool from '../src/config/db.js';
import dotenv from 'dotenv';

dotenv.config();

async function resetDatabase() {
  try {
    console.log('🗄️ Resetting database...');

    // Drop existing tables
    await pool.query('DROP TABLE IF EXISTS reservations');
    await pool.query('DROP TABLE IF EXISTS users');
    await pool.query('DROP TABLE IF EXISTS login');

    console.log('✅ Existing tables dropped');

    // Recreate tables
    await pool.query(`
      CREATE TABLE users (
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

    await pool.query(`
      CREATE TABLE login (
        id INT AUTO_INCREMENT PRIMARY KEY,
        Admin_Name VARCHAR(50) UNIQUE NOT NULL,
        Admin_Password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE reservations (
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

    console.log('✅ Tables recreated');

    // Insert default data
    const bcrypt = await import('bcrypt');
    const adminPassword = await bcrypt.default.hash('admin123', 10);
    const userPassword = await bcrypt.default.hash('password123', 10);

    await pool.query(
      'INSERT INTO login (Admin_Name, Admin_Password) VALUES (?, ?)',
      ['admin', adminPassword]
    );

    await pool.query(
      'INSERT INTO users (firstname, lastname, email, phone, username, password, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
      ['Test', 'User', 'test@example.com', '1234567890', 'testuser', userPassword, '123 Test Street']
    );

    await pool.query(
      'INSERT INTO reservations (name, address, email, phone, rev_date, rev_time, hours, price) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      ['John Doe', '456 Main Street', 'john@example.com', '9876543210', '2024-01-15', '14:00:00', 2, 50.00]
    );

    console.log('✅ Default data inserted');
    console.log('🎉 Database reset completed!');
    console.log('👤 Admin: admin / admin123');
    console.log('👤 User: testuser / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Database reset failed:', error.message);
    process.exit(1);
  }
}

resetDatabase(); 