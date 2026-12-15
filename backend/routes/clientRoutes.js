import { Router } from 'express';
import {
  getPublicClients,
  getAllClientsAdmin,
  createClient,
  updateClient,
  deleteClient,
} from '../controllers/clientController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId } from '../middleware/validateMiddleware.js';

const router = Router();

// Public routes
router.get('/', getPublicClients);

// Admin routes
router.get('/admin/all', protectAdmin, getAllClientsAdmin);
router.post('/', protectAdmin, createClient);
router.put('/:id', protectAdmin, validateObjectId('id'), updateClient);
router.delete('/:id', protectAdmin, validateObjectId('id'), deleteClient);

export default router;
