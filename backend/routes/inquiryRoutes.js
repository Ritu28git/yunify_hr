import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  submitInquiry,
  getInquiriesAdmin,
  updateInquiryAdmin,
  deleteInquiryAdmin,
} from '../controllers/inquiryController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { validateObjectId } from '../middleware/validateMiddleware.js';

const router = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries submitted recently. Please try again later.',
  },
});

// Public route
router.post('/', inquiryLimiter, submitInquiry);

// Admin routes
router.get('/admin/all', protectAdmin, getInquiriesAdmin);
router.patch('/:id', protectAdmin, validateObjectId('id'), updateInquiryAdmin);
router.delete('/:id', protectAdmin, validateObjectId('id'), deleteInquiryAdmin);

export default router;
