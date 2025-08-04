-- Futsal Reservation System Database Schema

-- Users table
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
);

-- Admin login table
CREATE TABLE IF NOT EXISTS login (
  id INT AUTO_INCREMENT PRIMARY KEY,
  Admin_Name VARCHAR(50) UNIQUE NOT NULL,
  Admin_Password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Reservations table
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
);

-- Insert default admin user
INSERT IGNORE INTO login (Admin_Name, Admin_Password) VALUES ('admin', '$2b$10$...'); -- Will be hashed by bcrypt

-- Insert sample user
INSERT IGNORE INTO users (firstname, lastname, email, phone, username, password, address) 
VALUES ('Test', 'User', 'test@example.com', '1234567890', 'testuser', '$2b$10$...', '123 Test Street');

-- Insert sample reservation
INSERT IGNORE INTO reservations (name, address, email, phone, rev_date, rev_time, hours, price) 
VALUES ('John Doe', '456 Main Street', 'john@example.com', '9876543210', '2024-01-15', '14:00:00', 2, 50.00); 