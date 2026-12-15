import { Client } from '../models/Client.js';
import { asyncHandler } from '../middleware/validateMiddleware.js';
import { createAdminCrudHandlers } from './crudHelper.js';

const ALLOWED_CLIENT_FIELDS = [
  'name',
  'industry',
  'engagementType',
  'summary',
  'websiteUrl',
  'logoUrl',
  'testimonialQuote',
  'testimonialAuthor',
  'testimonialRole',
  'isFeatured',
  'displayOrder',
  'isActive',
];

const adminCrud = createAdminCrudHandlers(Client, 'Client', ALLOWED_CLIENT_FIELDS, {
  displayOrder: 1,
  createdAt: -1,
});

export const getPublicClients = asyncHandler(async (_req, res) => {
  const clients = await Client.find({ isActive: true }).sort({ displayOrder: 1, createdAt: -1 });
  res.json({
    success: true,
    count: clients.length,
    data: clients,
  });
});

export const getAllClientsAdmin = adminCrud.getAllAdmin;
export const createClient = adminCrud.create;
export const updateClient = adminCrud.update;
export const deleteClient = adminCrud.remove;
