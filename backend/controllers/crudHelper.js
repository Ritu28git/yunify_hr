import { asyncHandler, pickAllowedFields } from '../middleware/validateMiddleware.js';

export const createAdminCrudHandlers = (Model, resourceLabel, allowedFields, defaultSort = { displayOrder: 1, createdAt: -1 }) => ({
  getAllAdmin: asyncHandler(async (_req, res) => {
    const items = await Model.find().sort(defaultSort);
    res.json({
      success: true,
      count: items.length,
      data: items,
    });
  }),

  create: asyncHandler(async (req, res) => {
    const payload = pickAllowedFields(req.body, allowedFields);
    const created = await Model.create(payload);
    res.status(201).json({
      success: true,
      message: `${resourceLabel} created successfully.`,
      data: created,
    });
  }),

  update: asyncHandler(async (req, res) => {
    const updates = pickAllowedFields(req.body, allowedFields);
    const updated = await Model.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: `${resourceLabel} not found.`,
      });
    }

    return res.json({
      success: true,
      message: `${resourceLabel} updated successfully.`,
      data: updated,
    });
  }),

  remove: asyncHandler(async (req, res) => {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `${resourceLabel} not found.`,
      });
    }

    return res.json({
      success: true,
      message: `${resourceLabel} deleted successfully.`,
    });
  }),
});
