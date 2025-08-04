import express from 'express';
const router = express.Router();
import * as passwordController from '../controllers/passwordController.js';

// Admin password reset (set new password)
router.post('/admin/reset', passwordController.adminReset);

// User password reset (set new password)
router.post('/user/reset', passwordController.userReset);

export default router;
