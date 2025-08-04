import express from 'express';
const router = express.Router();
import * as reservationController from '../controllers/reservationController.js';

// Get all reservations
router.get('/', reservationController.getAllReservations);

// Get single reservation by id
router.get('/:id', reservationController.getReservationById);

// Create a new reservation
router.post('/', reservationController.createReservation);

// Update a reservation
router.put('/:id', reservationController.updateReservation);

// Delete a reservation
router.delete('/:id', reservationController.deleteReservation);

export default router;
