import { Service } from '../models/Service.js';
import { asyncHandler } from '../middleware/validateMiddleware.js';
import { createAdminCrudHandlers } from './crudHelper.js';

const ALLOWED_SERVICE_FIELDS = [
  'title',
  'slug',
  'tagline',
  'shortDescription',
  'description',
  'features',
  'iconKey',
  'accentColor',
  'displayOrder',
  'isActive',
];

const adminCrud = createAdminCrudHandlers(Service, 'Service', ALLOWED_SERVICE_FIELDS, {
  displayOrder: 1,
  createdAt: 1,
});

export const getPublicServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ isActive: true }).sort({ displayOrder: 1, createdAt: 1 });
  res.json({
    success: true,
    count: services.length,
    data: services,
  });
});

export const getPublicServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({
    slug: String(req.params.slug).toLowerCase(),
    isActive: true,
  });

  if (!service) {
    return res.status(404).json({
      success: false,
      message: 'Service not found.',
    });
  }

  return res.json({
    success: true,
    data: service,
  });
});

export const getAllServicesAdmin = adminCrud.getAllAdmin;
export const createService = adminCrud.create;
export const updateService = adminCrud.update;
export const deleteService = adminCrud.remove;
