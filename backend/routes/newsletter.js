import express from 'express';
import { subscribe, getAllSubscribers } from '../controllers/newsletterController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/', subscribe);
router.get('/admin', auth, getAllSubscribers);

export default router; 