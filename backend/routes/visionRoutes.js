import { Router } from 'express';
import {
  getPublicVisionPillars,
  getAllVisionPillarsAdmin,
  createVisionPillar,
  updateVisionPillar,
  deleteVisionPillar,
} from '../controllers/visionController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId } from '../middleware/validateMiddleware.js';

const router = Router();

// Public route
router.get('/', getPublicVisionPillars);

// Admin routes
router.get('/admin/all', protectAdmin, getAllVisionPillarsAdmin);
router.post('/', protectAdmin, createVisionPillar);
router.put('/:id', protectAdmin, validateObjectId('id'), updateVisionPillar);
router.delete('/:id', protectAdmin, validateObjectId('id'), deleteVisionPillar);

export default router;
