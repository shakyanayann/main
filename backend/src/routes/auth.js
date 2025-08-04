import express from 'express';
const router = express.Router();
import * as authController from '../controllers/authController.js';

// User login
router.post('/user/login', authController.userLogin);

// Admin login
router.post('/admin/login', authController.adminLogin);

export default router;
