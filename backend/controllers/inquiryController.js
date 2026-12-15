import { Inquiry, INQUIRY_STATUSES } from '../models/Inquiry.js';
import { asyncHandler, pickAllowedFields } from '../middleware/validateMiddleware.js';

const PUBLIC_INQUIRY_FIELDS = [
  'fullName',
  'companyName',
  'email',
  'phone',
  'serviceInterest',
  'message',
];

export const submitInquiry = asyncHandler(async (req, res) => {
  const payload = pickAllowedFields(req.body, PUBLIC_INQUIRY_FIELDS);
  const inquiry = await Inquiry.create({
    ...payload,
    status: 'new',
  });

  res.status(201).json({
    success: true,
    message: 'Thank you for contacting Yunify HR and IT Solutions. Your inquiry has been received.',
    data: {
      id: inquiry._id,
      createdAt: inquiry.createdAt,
    },
  });
});

export const getInquiriesAdmin = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && INQUIRY_STATUSES.includes(req.query.status)) {
    filter.status = req.query.status;
  }
  if (req.query.serviceInterest) {
    filter.serviceInterest = String(req.query.serviceInterest);
  }

  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 25));
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Inquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Inquiry.countDocuments(filter),
  ]);

  res.json({
    success: true,
    count: items.length,
    total,
    page,
    totalPages: Math.ceil(total / limit) || 1,
    data: items,
  });
});

export const updateInquiryAdmin = asyncHandler(async (req, res) => {
  const updates = pickAllowedFields(req.body, ['status', 'adminNotes']);
  const updated = await Inquiry.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!updated) {
    return res.status(404).json({
      success: false,
      message: 'Inquiry not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Inquiry updated successfully.',
    data: updated,
  });
});

export const deleteInquiryAdmin = asyncHandler(async (req, res) => {
  const deleted = await Inquiry.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Inquiry not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Inquiry deleted successfully.',
  });
});
