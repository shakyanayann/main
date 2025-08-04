import express from 'express';
const router = express.Router();
import * as userController from '../controllers/userController.js';

// Get all users
router.get('/', userController.getAllUsers);

// Get single user by id
router.get('/:id', userController.getUserById);

// Register a new user
router.post('/register', userController.registerUser);

// Update a user
router.put('/:id', userController.updateUser);

// Delete a user
router.delete('/:id', userController.deleteUser);

export default router;
