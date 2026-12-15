import { Router } from 'express';
import mongoose from 'mongoose';
import authRoutes from './authRoutes.js';
import serviceRoutes from './serviceRoutes.js';
import clientRoutes from './clientRoutes.js';
import inquiryRoutes from './inquiryRoutes.js';
import visionRoutes from './visionRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import careerRoutes from './careerRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const dbState = dbStates[mongoose.connection.readyState] || 'unknown';

  res.json({
    success: true,
    company: 'Yunify HR and IT Solutions Private Limited',
    status: 'ok',
    database: dbState,
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/clients', clientRoutes);
router.use('/inquiries', inquiryRoutes);
router.use('/vision', visionRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/careers', careerRoutes);

export default router;
