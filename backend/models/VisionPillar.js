import mongoose from 'mongoose';
import { BRAND_ACCENTS } from './Service.js';

const PILLAR_CATEGORIES = ['vision', 'mission', 'value', 'roadmap'];

const visionPillarSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    category: {
      type: String,
      enum: PILLAR_CATEGORIES,
      default: 'vision',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    accentColor: {
      type: String,
      enum: BRAND_ACCENTS,
      default: '#4059D8',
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

visionPillarSchema.index({ category: 1, displayOrder: 1 });

export const VisionPillar = mongoose.model('VisionPillar', visionPillarSchema);
