import { Router } from 'express';
import { getDashboardSummary } from '../controllers/dashboardController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/summary', protectAdmin, getDashboardSummary);

export default router;
