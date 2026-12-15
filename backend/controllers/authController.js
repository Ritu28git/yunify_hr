import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import { env } from '../config/env.js';
import { asyncHandler } from '../middleware/validateMiddleware.js';

const signAdminToken = (admin) => {
  if (!env.jwtSecret) {
    const error = new Error('JWT_SECRET is not configured in environment variables.');
    error.statusCode = 500;
    throw error;
  }
  return jwt.sign(
    { sub: admin._id.toString(), role: admin.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
};

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.',
    });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const admin = await Admin.findOne({ email: normalizedEmail }).select('+password');

  if (!admin || !admin.isActive) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.',
    });
  }

  const isPasswordValid = await admin.comparePassword(String(password));
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.',
    });
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin);

  return res.json({
    success: true,
    token,
    admin: admin.toJSON(),
  });
});

export const getCurrentAdmin = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    admin: req.admin,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: 'Current password and new password are required.',
    });
  }

  if (String(newPassword).length < 8) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 8 characters long.',
    });
  }

  const admin = await Admin.findById(req.admin._id).select('+password');
  if (!admin) {
    return res.status(404).json({
      success: false,
      message: 'Admin account not found.',
    });
  }

  const matches = await admin.comparePassword(String(currentPassword));
  if (!matches) {
    return res.status(401).json({
      success: false,
      message: 'Current password is incorrect.',
    });
  }

  admin.password = String(newPassword);
  await admin.save();

  return res.json({
    success: true,
    message: 'Password updated successfully.',
  });
});
