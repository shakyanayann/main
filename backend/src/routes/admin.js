import express from 'express';
const router = express.Router();

// Example protected admin endpoint
router.get('/dashboard', (req, res) => {
  res.json({ message: 'Welcome to the admin dashboard!', user: req.user });
});

// Add more admin routes as needed

export default router;
