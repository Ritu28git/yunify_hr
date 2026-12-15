import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  submitJobApplication,
  getApplicationsAdmin,
  updateApplicationAdmin,
  deleteApplicationAdmin,
} from '../controllers/careerController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId } from '../middleware/validateMiddleware.js';

const router = Router();

const applyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many applications submitted recently. Please try again shortly.',
  },
});

router.post('/apply', applyLimiter, submitJobApplication);
router.get('/admin/all', protectAdmin, getApplicationsAdmin);
router.patch('/:id', protectAdmin, validateObjectId('id'), updateApplicationAdmin);
router.delete('/:id', protectAdmin, validateObjectId('id'), deleteApplicationAdmin);

export default router;
