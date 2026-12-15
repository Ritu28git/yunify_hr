import { Service } from '../models/Service.js';
import { Client } from '../models/Client.js';
import { Inquiry } from '../models/Inquiry.js';
import { VisionPillar } from '../models/VisionPillar.js';
import { asyncHandler } from '../middleware/validateMiddleware.js';

export const getDashboardSummary = asyncHandler(async (_req, res) => {
  const [
    totalServices,
    activeServices,
    totalClients,
    activeClients,
    totalVisionPillars,
    inquiryStatusCounts,
    recentInquiries,
  ] = await Promise.all([
    Service.countDocuments(),
    Service.countDocuments({ isActive: true }),
    Client.countDocuments(),
    Client.countDocuments({ isActive: true }),
    VisionPillar.countDocuments({ isActive: true }),
    Inquiry.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]),
    Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('fullName companyName email serviceInterest status createdAt'),
  ]);

  const inquiryBreakdown = {
    new: 0,
    in_review: 0,
    contacted: 0,
    archived: 0,
  };

  let totalInquiries = 0;
  for (const row of inquiryStatusCounts) {
    if (Object.prototype.hasOwnProperty.call(inquiryBreakdown, row._id)) {
      inquiryBreakdown[row._id] = row.count;
    }
    totalInquiries += row.count;
  }

  res.json({
    success: true,
    data: {
      counts: {
        totalServices,
        activeServices,
        totalClients,
        activeClients,
        totalVisionPillars,
        totalInquiries,
        inquiryBreakdown,
      },
      recentInquiries,
    },
  });
});
