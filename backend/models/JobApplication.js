import mongoose from 'mongoose';

export const EDUCATION_OPTIONS = ['10th', '12th', 'Graduate'];
export const EXPERIENCE_OPTIONS = ['Fresher', '0-1 Year', '1-3 Year', '3+ Year'];
export const APPLICATION_STATUSES = ['new', 'shortlisted', 'contacted', 'archived'];

const jobApplicationSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: [120, 'Job title cannot exceed 120 characters'],
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [120, 'Full name cannot exceed 120 characters'],
    },
    mobileNumber: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      maxlength: [20, 'Mobile number cannot exceed 20 characters'],
    },
    whatsappNumber: {
      type: String,
      required: [true, 'WhatsApp number is required'],
      trim: true,
      maxlength: [20, 'WhatsApp number cannot exceed 20 characters'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      maxlength: [100, 'City cannot exceed 100 characters'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [18, 'Minimum age is 18'],
      max: [70, 'Maximum age is 70'],
    },
    education: {
      type: String,
      enum: EDUCATION_OPTIONS,
      required: [true, 'Education is required'],
    },
    experience: {
      type: String,
      enum: EXPERIENCE_OPTIONS,
      required: [true, 'Experience is required'],
    },
    resumeFileName: {
      type: String,
      trim: true,
      maxlength: [255, 'Resume filename cannot exceed 255 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'new',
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

jobApplicationSchema.index({ jobTitle: 1, createdAt: -1 });

export const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);
