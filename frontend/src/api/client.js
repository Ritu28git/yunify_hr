const API_BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_STORAGE_KEY = 'yunify_admin_token';

export const getStoredToken = () => {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const setStoredToken = (token) => {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
};

const NOTIFICATION_EMAIL = 'yunifyhritsolutions@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${NOTIFICATION_EMAIL}`;

export class ApiError extends Error {
  constructor(message, status, details, hasJsonError = false) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
    this.hasJsonError = hasJsonError;
  }
}

export const isBackendValidationError = (err) =>
  err instanceof ApiError &&
  err.hasJsonError &&
  err.status >= 400 &&
  err.status < 500 &&
  err.status !== 404;

/**
 * Sends form submission details (and optional file attachment) directly to the
 * company Gmail inbox via FormSubmit AJAX, working even without a live backend.
 */
export const sendEmailNotification = async ({ subject, fields, attachment }) => {
  const formData = new FormData();
  formData.append('_subject', subject);
  formData.append('_template', 'table');

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      formData.append(key, String(value).trim());
    }
  }

  if (attachment instanceof File) {
    formData.append('attachment', attachment, attachment.name);
  }

  const response = await fetch(FORMSUBMIT_AJAX_URL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });

  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success === 'false' || result?.success === false) {
    throw new Error(result?.message || 'Unable to send email notification right now.');
  }

  return result;
};

export const apiRequest = async (path, options = {}) => {
  const { method = 'GET', body, auth = false, signal } = options;
  const headers = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const message = data?.message || `Request failed (${response.status})`;
    throw new ApiError(message, response.status, data?.details, Boolean(data));
  }

  return data;
};
