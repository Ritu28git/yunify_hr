import mongoose from 'mongoose';

const ENGAGEMENT_TYPES = [
  'Permanent Hiring',
  'Contractual Hiring',
  'Website Solutions',
  'IT Solutions',
  'Payroll Management',
  'Supply Chain Management',
  'Work Force Management',
  'Corparate gifting',
  'Digital Marketing',
  'Marketing Solution'
];

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: [140, 'Client name cannot exceed 140 characters'],
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      trim: true,
      maxlength: [100, 'Industry cannot exceed 100 characters'],
    },
    engagementType: {
      type: String,
      enum: ENGAGEMENT_TYPES,
      default: 'Integrated HR & IT',
    },
    summary: {
      type: String,
      trim: true,
      maxlength: [600, 'Summary cannot exceed 600 characters'],
      default: '',
    },
    websiteUrl: {
      type: String,
      trim: true,
      default: '',
    },
    logoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    testimonialQuote: {
      type: String,
      trim: true,
      maxlength: [800, 'Testimonial quote cannot exceed 800 characters'],
      default: '',
    },
    testimonialAuthor: {
      type: String,
      trim: true,
      maxlength: [120, 'Testimonial author cannot exceed 120 characters'],
      default: '',
    },
    testimonialRole: {
      type: String,
      trim: true,
      maxlength: [120, 'Testimonial role cannot exceed 120 characters'],
      default: '',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

clientSchema.index({ isActive: 1, displayOrder: 1 });

export const Client = mongoose.model('Client', clientSchema);
