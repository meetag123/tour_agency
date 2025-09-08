import express from 'express';
import { getAllDestinations, addDestination, updateDestination, deleteDestination } from '../controllers/destinationController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllDestinations);
router.post('/add', auth, addDestination);
router.put('/:id', auth, updateDestination);
router.delete('/:id', auth, deleteDestination);

export default router; 