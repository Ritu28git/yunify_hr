import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { loginAdmin, getCurrentAdmin, changePassword } from '../controllers/authController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again after 15 minutes.',
  },
});

router.post('/login', authLimiter, loginAdmin);
router.get('/me', protectAdmin, getCurrentAdmin);
router.patch('/change-password', protectAdmin, changePassword);

export default router;
