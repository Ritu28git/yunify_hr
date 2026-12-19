import { useEffect, useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle, Quote, Send, Star } from 'lucide-react';
import { apiRequest, sendEmailNotification } from '../api/client';
import { OFFICIAL_CLIENTS_LIST } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { ClientRowSlider } from '../components/common/ClientRowSlider';

const INITIAL_REVIEW_FORM = {
  reviewerName: '',
  companyOrRole: '',
  rating: '5',
  reviewText: '',
};

export const Clients = () => {
  const [clients, setClients] = useState(OFFICIAL_CLIENTS_LIST);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState(INITIAL_REVIEW_FORM);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewStatus, setReviewStatus] = useState(null);

  const reviewerNameId = useId();
  const companyRoleId = useId();
  const reviewTextId = useId();

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/clients', { signal: controller.signal })
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setClients(res.data);
        }
      })
      .catch(() => {
        // Keep official Partner directory fallback if backend/DB is empty or offline
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const verifiedReviews = useMemo(
    () => clients.filter((client) => client.testimonialQuote && client.testimonialQuote.trim()),
    [clients]
  );

  const handleReviewChange = (event) => {
    const { name, value } = event.target;
    setReviewForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    setSubmittingReview(true);
    setReviewStatus(null);

    try {
      await sendEmailNotification({
        subject: `New Client Review (${reviewForm.rating}/5) - ${reviewForm.reviewerName.trim()}`,
        fields: {
          'Reviewer Name': reviewForm.reviewerName.trim(),
          'Company / Designation': reviewForm.companyOrRole.trim(),
          Rating: `${reviewForm.rating} / 5 Stars`,
          Review: reviewForm.reviewText.trim(),
        },
      });
      setReviewStatus({
        type: 'success',
        text: 'Thank you! Your review has been submitted to our team.',
      });
      setReviewForm(INITIAL_REVIEW_FORM);
    } catch (err) {
      setReviewStatus({
        type: 'error',
        text:
          err.message ||
          'Unable to submit your review right now. Please try again or email yunifyhritsolutions@gmail.com.',
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-blue/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            Our Clients
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Trusted Corporate Partnerships
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Organizations across retail, quick commerce, financial services, logistics, FMCG,
            hospitality, and IT partnering with Yunify HR and IT Solutions Private Limited.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Partner Directory"
            title="Companies We Work With"
            subtitle="Proudly partnering with leading brands across e-commerce, infrastructure, retail, finance, hospitality, and technology."
          />

          {isLoading ? (
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className="h-32 animate-pulse rounded-2xl border border-brand-navy/8 bg-brand-surface"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <ClientRowSlider items={clients} />
            </div>
          )}

          {/* Client & Candidate Reviews */}
          <div className="mt-16">
            <SectionHeader
              badge="Client Feedback"
              title="Verified Client Reviews"
              subtitle="Authentic feedback from organizations and professionals who have worked with Yunify HR and IT Solutions."
            />

            {verifiedReviews.length > 0 && (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {verifiedReviews.map((client) => (
                  <blockquote
                    key={`review-${client._id || client.name}`}
                    className="flex flex-col justify-between rounded-3xl border border-brand-navy/10 bg-brand-surface p-6 shadow-sm"
                  >
                    <div>
                      <Quote className="h-5 w-5 text-brand-purple" aria-hidden="true" />
                      <p className="mt-3 text-sm leading-relaxed text-brand-navy/85">
                        &ldquo;{client.testimonialQuote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-brand-navy/10 pt-3">
                      <p className="font-display text-sm font-bold text-brand-navy">
                        {client.testimonialAuthor || client.name}
                      </p>
                      <p className="text-xs text-brand-navy/65">
                        {client.testimonialRole ? `${client.testimonialRole} · ` : ''}
                        {client.name}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}

            <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-brand-navy/10 bg-brand-surface/70 p-6 shadow-soft sm:p-8">
              <h3 className="font-display text-xl font-bold text-brand-navy">
                Share Your Real Review
              </h3>
              <p className="mt-1 text-sm text-brand-navy/70">
                Worked with Yunify? Submit your genuine feedback for review and publication.
              </p>

              <div aria-live="polite" className="mt-4">
                {reviewStatus && (
                  <div
                    role={reviewStatus.type === 'error' ? 'alert' : 'status'}
                    className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm ${
                      reviewStatus.type === 'success'
                        ? 'border-brand-cyan/40 bg-brand-cyan/10 text-brand-navy'
                        : 'border-brand-magenta/40 bg-brand-magenta/10 text-brand-navy'
                    }`}
                  >
                    {reviewStatus.type === 'success' ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-magenta"
                        aria-hidden="true"
                      />
                    )}
                    <span>{reviewStatus.text}</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={reviewerNameId}
                      className="block text-sm font-semibold text-brand-navy"
                    >
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={reviewerNameId}
                      name="reviewerName"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={reviewForm.reviewerName}
                      onChange={handleReviewChange}
                      placeholder="Enter your name"
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-base text-brand-navy focus:border-brand-blue"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={companyRoleId}
                      className="block text-sm font-semibold text-brand-navy"
                    >
                      Company / Role <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={companyRoleId}
                      name="companyOrRole"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="organization"
                      value={reviewForm.companyOrRole}
                      onChange={handleReviewChange}
                      placeholder="e.g. HR Manager, Company"
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-2 text-base text-brand-navy focus:border-brand-blue"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="block text-sm font-semibold text-brand-navy">
                    Rating <span aria-hidden="true">*</span>
                  </legend>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {['5', '4', '3', '2', '1'].map((val) => {
                      const active = reviewForm.rating === val;
                      return (
                        <label
                          key={val}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                            active
                              ? 'border-brand-purple bg-brand-purple text-white'
                              : 'border-brand-navy/15 bg-white text-brand-navy hover:border-brand-purple/40'
                          }`}
                        >
                          <input
                            type="radio"
                            name="rating"
                            value={val}
                            checked={active}
                            onChange={handleReviewChange}
                            className="visually-hidden"
                          />
                          <Star
                            className="h-3.5 w-3.5"
                            fill={active ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                          <span>{val}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor={reviewTextId}
                    className="block text-sm font-semibold text-brand-navy"
                  >
                    Your Review <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id={reviewTextId}
                    name="reviewText"
                    required
                    minLength={10}
                    maxLength={800}
                    rows={3}
                    value={reviewForm.reviewText}
                    onChange={handleReviewChange}
                    placeholder="Share your genuine experience with Yunify..."
                    className="yunify-input mt-1 w-full rounded-2xl border border-brand-navy/15 bg-white px-4 py-3 text-base text-brand-navy focus:border-brand-blue"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="bg-yunify-gradient inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submittingReview ? 'Submitting Review...' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="bg-yunify-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Partner With Yunify
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
