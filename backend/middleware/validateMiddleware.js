import mongoose from 'mongoose';

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const validateObjectId = (paramName = 'id') => (req, res, next) => {
  const value = req.params[paramName];
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return res.status(400).json({
      success: false,
      message: `Invalid resource identifier for '${paramName}'.`,
    });
  }
  return next();
};

export const pickAllowedFields = (source, allowedFields) => {
  const filtered = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(source, field) && source[field] !== undefined) {
      filtered[field] = source[field];
    }
  }
  return filtered;
};
