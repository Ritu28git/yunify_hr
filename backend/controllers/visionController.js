import { VisionPillar } from '../models/VisionPillar.js';
import { asyncHandler } from '../middleware/validateMiddleware.js';
import { createAdminCrudHandlers } from './crudHelper.js';

const ALLOWED_VISION_FIELDS = [
  'title',
  'category',
  'description',
  'accentColor',
  'displayOrder',
  'isActive',
];

const adminCrud = createAdminCrudHandlers(VisionPillar, 'Vision pillar', ALLOWED_VISION_FIELDS, {
  displayOrder: 1,
  createdAt: 1,
});

export const getPublicVisionPillars = asyncHandler(async (_req, res) => {
  const pillars = await VisionPillar.find({ isActive: true }).sort({ displayOrder: 1, createdAt: 1 });
  res.json({
    success: true,
    count: pillars.length,
    data: pillars,
  });
});

export const getAllVisionPillarsAdmin = adminCrud.getAllAdmin;
export const createVisionPillar = adminCrud.create;
export const updateVisionPillar = adminCrud.update;
export const deleteVisionPillar = adminCrud.remove;
