import { JobApplication, APPLICATION_STATUSES } from '../models/JobApplication.js';
import { asyncHandler, pickAllowedFields } from '../middleware/validateMiddleware.js';

const PUBLIC_APPLICATION_FIELDS = [
  'jobTitle',
  'fullName',
  'mobileNumber',
  'whatsappNumber',
  'city',
  'age',
  'education',
  'experience',
  'resumeFileName',
];

export const submitJobApplication = asyncHandler(async (req, res) => {
  const payload = pickAllowedFields(req.body, PUBLIC_APPLICATION_FIELDS);
  const application = await JobApplication.create({
    ...payload,
    age: Number(payload.age),
    status: 'new',
  });

  res.status(201).json({
    success: true,
    message: 'Thank you, your application submitted, we will call you soon.',
    data: {
      id: application._id,
      jobTitle: application.jobTitle,
      createdAt: application.createdAt,
    },
  });
});

export const getApplicationsAdmin = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && APPLICATION_STATUSES.includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const applications = await JobApplication.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({
    success: true,
    count: applications.length,
    data: applications,
  });
});

export const updateApplicationAdmin = asyncHandler(async (req, res) => {
  const updates = pickAllowedFields(req.body, ['status']);
  const updated = await JobApplication.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!updated) {
    return res.status(404).json({
      success: false,
      message: 'Application not found.',
    });
  }

  return res.json({
    success: true,
    data: updated,
  });
});

export const deleteApplicationAdmin = asyncHandler(async (req, res) => {
  const deleted = await JobApplication.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Application not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Application deleted successfully.',
  });
});
