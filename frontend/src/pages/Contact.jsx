import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, AlertCircle, Building2, MailCheck, Briefcase } from 'lucide-react';
import { apiRequest, isBackendValidationError, sendEmailNotification } from '../api/client';
import { COMPANY_INFO } from '../data/companyContent';

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  serviceInterest: 'General Inquiry',
  message: '',
};

export const Contact = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    const preselected = searchParams.get('service');
    if (preselected && COMPANY_INFO.serviceInterests.includes(preselected)) {
      setForm((prev) => ({ ...prev, serviceInterest: preselected }));
    }
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    const emailOptions = {
      subject: `New Business Inquiry: ${form.serviceInterest} - ${form.fullName.trim()}`,
      fields: {
        'Full Name': form.fullName.trim(),
        'Company / Organization': form.companyName.trim() || 'Not provided',
        Email: form.email.trim(),
        Phone: form.phone.trim() || 'Not provided',
        'Service Interest': form.serviceInterest,
        Message: form.message.trim(),
      },
    };

    try {
      const response = await apiRequest('/inquiries', {
        method: 'POST',
        body: form,
      });
      await sendEmailNotification(emailOptions).catch(() => null);
      setStatusMessage({
        type: 'success',
        text:
          response?.message ||
          'Thank you for contacting Yunify HR and IT Solutions. Your inquiry has been received.',
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      if (isBackendValidationError(error)) {
        setStatusMessage({
          type: 'error',
          text: error.message || 'Unable to submit your inquiry right now. Please try again.',
        });
      } else {
        try {
          await sendEmailNotification(emailOptions);
          setStatusMessage({
            type: 'success',
            text: 'Thank you for contacting Yunify HR and IT Solutions. Your inquiry has been sent to our team.',
          });
          setForm(INITIAL_FORM);
        } catch (emailErr) {
          setStatusMessage({
            type: 'error',
            text:
              emailErr.message ||
              'Unable to submit your inquiry right now. Please email yunifyhritsolutions@gmail.com directly.',
          });
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          className="pointer-events-none absolute -right-16 top-0 h-80 w-80 rounded-full bg-brand-magenta/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            Contact Us
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s Discuss Your HR &amp; IT Goals
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Share your requirements with {COMPANY_INFO.legalName}. Every submission is logged directly
            for review by our administrative team.
          </p>
        </div>
      </section>

      <section className="bg-brand-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Information Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-brand-navy/10 bg-white p-7 shadow-soft">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-purple text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-brand-navy">
                {COMPANY_INFO.legalName}
              </h2>
              <p className="mt-1 text-sm font-medium text-brand-purple">{COMPANY_INFO.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">
                Reach out to initiate discussions on talent acquisition, workforce staffing, IT
                modernization, or payroll management.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-navy/10 bg-white p-7 shadow-soft">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue text-white">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                Practices Covered
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-brand-navy/75">
                <li>• HR Recruitment &amp; Role Screening</li>
                <li>• Permanent &amp; Contract Staffing Solutions</li>
                <li>• Custom IT &amp; Digital Infrastructure Solutions</li>
                <li>• End-to-End Payroll Management</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-brand-navy/10 bg-white p-7 shadow-soft">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-cyan text-white">
                <MailCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                Direct Inquiry Routing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                Select your primary service interest in the form so your inquiry reaches the right
                specialist team promptly.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-4xl border border-brand-navy/10 bg-white p-8 shadow-soft sm:p-10">
              <h2 id="contact-form-heading" className="font-display text-2xl font-bold text-brand-navy">
                Send an Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-brand-navy/65">
                Fields marked with <span aria-hidden="true">*</span> are required.
              </p>

              <div aria-live="polite" className="mt-5">
                {statusMessage && (
                  <div
                    role={statusMessage.type === 'error' ? 'alert' : 'status'}
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                      statusMessage.type === 'success'
                        ? 'border-brand-cyan/40 bg-brand-cyan/10 text-brand-navy'
                        : 'border-brand-magenta/40 bg-brand-magenta/10 text-brand-navy'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-magenta" aria-hidden="true" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                aria-labelledby="contact-form-heading"
                className="mt-6 space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-semibold text-brand-navy">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="yunify-input mt-1.5 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2.5 text-base text-brand-navy transition focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-sm font-semibold text-brand-navy">
                      Company / Organization
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      maxLength={140}
                      autoComplete="organization"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Organization name"
                      className="yunify-input mt-1.5 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2.5 text-base text-brand-navy transition focus:border-brand-blue"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-brand-navy">
                      Work Email <span aria-hidden="true">*</span>
                    </label>
                    <span id="email-format-hint" className="mt-0.5 block text-xs text-brand-navy/55">
                      Format: name@company.com
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-describedby="email-format-hint"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="yunify-input mt-1.5 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2.5 text-base text-brand-navy transition focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-brand-navy">
                      Phone Number
                    </label>
                    <span id="phone-format-hint" className="mt-0.5 block text-xs text-brand-navy/55">
                      Optional contact number
                    </span>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength={30}
                      autoComplete="tel"
                      aria-describedby="phone-format-hint"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 ..."
                      className="yunify-input mt-1.5 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2.5 text-base text-brand-navy transition focus:border-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceInterest" className="block text-sm font-semibold text-brand-navy">
                    Service Interest
                  </label>
                  <select
                    id="serviceInterest"
                    name="serviceInterest"
                    value={form.serviceInterest}
                    onChange={handleChange}
                    className="yunify-input mt-1.5 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2.5 text-base text-brand-navy transition focus:border-brand-blue"
                  >
                    {COMPANY_INFO.serviceInterests.map((interest) => (
                      <option key={interest} value={interest}>
                        {interest}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-brand-navy">
                    How Can We Help? <span aria-hidden="true">*</span>
                  </label>
                  <span id="message-hint" className="mt-0.5 block text-xs text-brand-navy/55">
                    Minimum 10 characters — share role requirements, staffing timeline, IT scope, or payroll questions.
                  </span>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    aria-describedby="message-hint"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    className="yunify-input mt-1.5 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-3 text-base text-brand-navy transition focus:border-brand-blue"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-yunify-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
