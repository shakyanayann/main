import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase, checkDatabaseConnection } from './config/initDb.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Express server is working!' });
});

// Auth routes (simplified)
import authRoutes from './routes/auth.js';
app.use('/api/auth', authRoutes);

// Admin routes (simplified)
import adminRoutes from './routes/admin.js';
app.use('/api/admin', adminRoutes);

// Reservation routes (simplified)
import reservationsRoutes from './routes/reservations.js';
app.use('/api/reservations', reservationsRoutes);

// User management routes
import usersRoutes from './routes/users.js';
app.use('/api/users', usersRoutes);

// Password reset endpoints
import passwordRoutes from './routes/password.js';
app.use('/api/password', passwordRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use('/*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

const PORT = process.env.PORT || 3000;

// Initialize database and start server
async function startServer() {
  try {
    // Check database connection
    await checkDatabaseConnection();
    
    // Initialize database tables
    await initializeDatabase();
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
      console.log(`👤 Default admin: admin / admin123`);
      console.log(`👤 Sample user: testuser / password123`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();

export default app;
