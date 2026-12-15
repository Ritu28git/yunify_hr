import { Router } from 'express';
import {
  getPublicServices,
  getPublicServiceBySlug,
  getAllServicesAdmin,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId } from '../middleware/validateMiddleware.js';

const router = Router();

// Public routes
router.get('/', getPublicServices);
router.get('/slug/:slug', getPublicServiceBySlug);

// Admin routes
router.get('/admin/all', protectAdmin, getAllServicesAdmin);
router.post('/', protectAdmin, createService);
router.put('/:id', protectAdmin, validateObjectId('id'), updateService);
router.delete('/:id', protectAdmin, validateObjectId('id'), deleteService);

export default router;
