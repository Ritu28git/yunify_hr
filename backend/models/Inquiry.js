import mongoose from 'mongoose';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SERVICE_INTERESTS = [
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

export const INQUIRY_STATUSES = ['new', 'in_review', 'contacted', 'archived'];

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [120, 'Full name cannot exceed 120 characters'],
    },
    companyName: {
      type: String,
      trim: true,
      maxlength: [140, 'Company name cannot exceed 140 characters'],
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
      default: '',
    },
    serviceInterest: {
      type: String,
      enum: SERVICE_INTERESTS,
      default: 'General Inquiry',
    },
    message: {
      type: String,
      required: [true, 'Inquiry message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [3000, 'Message cannot exceed 3000 characters'],
    },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: 'new',
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Admin notes cannot exceed 2000 characters'],
      default: '',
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

inquirySchema.index({ status: 1, createdAt: -1 });

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
