import express from 'express';
import { createBooking, getAllBookings } from '../controllers/bookingController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', auth, createBooking);
router.get('/admin', auth, getAllBookings);

export default router; 