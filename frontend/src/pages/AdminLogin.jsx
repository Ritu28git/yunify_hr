import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, AlertCircle, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from '../components/common/BrandLogo';

export const AdminLogin = () => {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative flex min-h-[78vh] items-center justify-center bg-brand-surface px-4 py-16">
      <div className="w-full max-w-md rounded-4xl border border-brand-navy/10 bg-white p-8 shadow-soft sm:p-10">
        <div className="flex flex-col items-center text-center">
          <BrandLogo darkText />
          <div className="bg-yunify-soft mt-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-brand-purple">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            Administrator Portal
          </div>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-brand-navy">
            Admin Sign In
          </h1>
          <p className="mt-1.5 text-sm text-brand-navy/65">
            Sign in with your authorized Yunify administrator account.
          </p>
        </div>

        <div aria-live="polite" className="mt-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border border-brand-magenta/40 bg-brand-magenta/10 p-3.5 text-sm text-brand-navy"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-magenta" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-semibold text-brand-navy">
              Admin Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@company.com"
              className="yunify-input mt-1.5 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 px-4 py-2.5 text-base text-brand-navy focus:border-brand-blue"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-semibold text-brand-navy">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="yunify-input min-h-[48px] w-full rounded-2xl border border-brand-navy/15 py-2.5 pl-4 pr-12 text-base text-brand-navy focus:border-brand-blue"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-brand-navy/60 transition hover:bg-brand-surface hover:text-brand-navy"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-yunify-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:opacity-60"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </section>
  );
};
