import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search, Bookmark, X, CheckCircle2, AlertCircle, Upload } from 'lucide-react';
import { apiRequest, isBackendValidationError, sendEmailNotification } from '../api/client';
import { CAREER_JOBS, EDUCATION_OPTIONS, EXPERIENCE_OPTIONS } from '../data/careerJobs';
import { INDIAN_STATES, UNION_TERRITORIES, DISTRICTS_BY_STATE } from '../data/indiaStatesDistricts';

const SAVED_JOBS_KEY = 'yunify_saved_jobs';

const INITIAL_FORM = {
  fullName: '',
  mobileNumber: '',
  whatsappNumber: '',
  state: '',
  district: '',
  age: '',
  education: '12th',
  experience: 'Fresher',
  resumeFileName: '',
  resumeFile: null,
};

const loadSavedIds = () => {
  try {
    const raw = localStorage.getItem(SAVED_JOBS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const Career = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState(loadSavedIds);
  const [selectedJob, setSelectedJob] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [sameAsMobile, setSameAsMobile] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const dialogRef = useRef(null);
  const dialogTitleId = useId();
  const searchInputId = useId();

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CAREER_JOBS;
    return CAREER_JOBS.filter((job) => job.title.toLowerCase().includes(q));
  }, [searchQuery]);

  const availableDistricts = useMemo(
    () => (form.state ? DISTRICTS_BY_STATE[form.state] || [] : []),
    [form.state]
  );

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedJob && !dialog.open) {
      dialog.showModal();
    } else if (!selectedJob && dialog.open) {
      dialog.close();
    }
  }, [selectedJob]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const handleNativeClose = () => {
      setSelectedJob(null);
      setSubmittedSuccess(false);
      setSubmitError('');
    };
    dialog.addEventListener('close', handleNativeClose);
    return () => dialog.removeEventListener('close', handleNativeClose);
  }, []);

  const toggleBookmark = (event, jobId) => {
    event.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const openApplyModal = (job) => {
    setForm(INITIAL_FORM);
    setSameAsMobile(false);
    setSubmittedSuccess(false);
    setSubmitError('');
    setSelectedJob(job);
  };

  const closeApplyModal = () => {
    dialogRef.current?.close();
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'mobileNumber' && sameAsMobile) {
        next.whatsappNumber = value;
      }
      if (name === 'state') {
        const nextDistricts = DISTRICTS_BY_STATE[value] || [];
        next.district = nextDistricts.length === 1 ? nextDistricts[0] : '';
      }
      return next;
    });
  };

  const handleSameAsMobileToggle = (event) => {
    const checked = event.target.checked;
    setSameAsMobile(checked);
    if (checked) {
      setForm((prev) => ({ ...prev, whatsappNumber: prev.mobileNumber }));
    }
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0] || null;
    setForm((prev) => ({
      ...prev,
      resumeFileName: file ? file.name : '',
      resumeFile: file,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedJob) return;

    setSubmitting(true);
    setSubmitError('');

    const payload = {
      jobTitle: selectedJob.title,
      fullName: form.fullName.trim(),
      mobileNumber: form.mobileNumber.trim(),
      whatsappNumber: form.whatsappNumber.trim(),
      city: `${form.district}, ${form.state}`.slice(0, 100),
      age: Number(form.age),
      education: form.education,
      experience: form.experience,
      resumeFileName: form.resumeFileName,
    };

    const emailOptions = {
      subject: `New Job Application: ${selectedJob.title} - ${payload.fullName}`,
      fields: {
        'Job Role': payload.jobTitle,
        'Full Name': payload.fullName,
        'Mobile Number': payload.mobileNumber,
        'WhatsApp Number': payload.whatsappNumber,
        State: form.state,
        'City / District': form.district,
        Age: payload.age,
        Education: payload.education,
        Experience: payload.experience,
        'Resume File': payload.resumeFileName || 'Not attached',
      },
      attachment: form.resumeFile,
    };

    try {
      await apiRequest('/careers/apply', {
        method: 'POST',
        body: payload,
      });
      await sendEmailNotification(emailOptions).catch(() => null);
      setSubmittedSuccess(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      if (isBackendValidationError(err)) {
        setSubmitError(err.message || 'Please check your details and try again.');
      } else {
        try {
          await sendEmailNotification(emailOptions);
          setSubmittedSuccess(true);
          setForm(INITIAL_FORM);
        } catch (emailErr) {
          setSubmitError(
            emailErr.message ||
              'Unable to submit right now. Please try again or email yunifyhritsolutions@gmail.com.'
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[82vh] bg-white">
      {/* Top Search & Heading Bar */}
      <section className="border-b border-blue-100 bg-gradient-to-b from-blue-50/70 to-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-600">
                Career Opportunities
              </span>
              <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                Featured <span className="text-blue-600">Jobs</span>
              </h1>
              <p className="mt-1.5 text-sm text-brand-navy/70 sm:text-base">
                Browse open roles and apply directly in seconds.
              </p>
            </div>

            <search className="w-full md:max-w-md">
              <label htmlFor={searchInputId} className="visually-hidden">
                Search jobs by title
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-4 h-4 w-4 text-blue-600"
                  aria-hidden="true"
                />
                <input
                  id={searchInputId}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search job role (e.g. Delivery Boy, Sales, BDM)..."
                  className="min-h-[48px] w-full rounded-full border border-blue-200 bg-white py-2.5 pl-11 pr-10 text-sm text-brand-navy shadow-sm transition placeholder:text-brand-navy/45 focus:border-blue-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear job search"
                    className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-brand-navy/50 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </search>
          </div>
        </div>
      </section>

      {/* Featured Jobs Grid: 2 cards per row on mobile, 4 cards per row on desktop */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          {filteredJobs.length === 0 ? (
            <div className="rounded-3xl border border-blue-100 bg-blue-50/40 px-6 py-12 text-center">
              <p className="font-display text-lg font-bold text-brand-navy">
                No jobs matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 inline-flex rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Show All {CAREER_JOBS.length} Jobs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {filteredJobs.map((job) => {
                const isSaved = savedIds.includes(job.id);
                return (
                  <article
                    key={job.id}
                    onClick={() => openApplyModal(job)}
                    className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-md sm:rounded-3xl"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-blue-50">
                        <img
                          src={job.imageUrl}
                          alt={job.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={(e) => toggleBookmark(e, job.id)}
                          aria-pressed={isSaved}
                          aria-label={isSaved ? `Remove ${job.title} bookmark` : `Bookmark ${job.title}`}
                          className={`absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition sm:right-3 sm:top-3 sm:h-9 sm:w-9 ${
                            isSaved
                              ? 'border-orange-500 bg-orange-500 text-white'
                              : 'border-white/80 bg-white/95 text-blue-600 hover:border-orange-300 hover:text-orange-500'
                          }`}
                        >
                          <Bookmark
                            className="h-4 w-4"
                            fill={isSaved ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <div className="px-3 pt-3 sm:px-4 sm:pt-4">
                        <h2 className="font-display text-sm font-bold leading-snug text-brand-navy group-hover:text-blue-700 sm:text-base">
                          {job.title}
                        </h2>
                      </div>
                    </div>

                    <div className="p-3 pt-3 sm:p-4 sm:pt-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openApplyModal(job);
                        }}
                        className="min-h-[40px] w-full rounded-xl bg-gradient-to-r from-blue-600 to-orange-500 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:from-blue-700 hover:to-orange-600 sm:min-h-[44px] sm:rounded-2xl sm:text-sm"
                      >
                        Apply Now
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Same-Page Application Popup Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        className="w-[calc(100%-1.5rem)] max-w-lg rounded-3xl border border-blue-100 bg-white p-0 text-brand-navy shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-blue-100 bg-gradient-to-r from-blue-600 to-orange-500 px-5 py-4 text-white">
          <div className="pr-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
              Quick Job Application
            </p>
            <h1 id={dialogTitleId} className="font-display text-base font-extrabold sm:text-lg">
              Apply For: {selectedJob?.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={closeApplyModal}
            aria-label="Close application popup"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-y-auto p-5 sm:p-6">
          <div aria-live="polite">
            {submittedSuccess ? (
              <div className="py-6 text-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <CheckCircle2 className="h-8 w-8 text-orange-500" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-extrabold text-brand-navy">
                  Application Received
                </h2>
                <p className="mt-2 text-sm font-medium text-brand-navy/80">
                  Thank you, your application submitted, we will call you soon.
                </p>
                <button
                  type="button"
                  onClick={closeApplyModal}
                  className="mt-6 min-h-[44px] rounded-full bg-gradient-to-r from-blue-600 to-orange-500 px-7 py-2.5 text-sm font-bold text-white shadow-sm"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-2xl border border-orange-300 bg-orange-50 p-3 text-sm text-brand-navy"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="career-job-title" className="block text-xs font-bold uppercase tracking-wider text-blue-700">
                    Applying For
                  </label>
                  <input
                    id="career-job-title"
                    type="text"
                    readOnly
                    value={selectedJob?.title || ''}
                    className="mt-1 min-h-[44px] w-full rounded-2xl border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-sm font-bold text-brand-navy"
                  />
                </div>

                <div>
                  <label htmlFor="career-fullName" className="block text-sm font-semibold text-brand-navy">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-fullName"
                    name="fullName"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleFieldChange}
                    placeholder="Enter your full name"
                    className="yunify-input mt-1 min-h-[46px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="career-mobile" className="block text-sm font-semibold text-brand-navy">
                      Mobile Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="career-mobile"
                      name="mobileNumber"
                      type="tel"
                      required
                      inputMode="numeric"
                      autoComplete="tel"
                      minLength={10}
                      maxLength={15}
                      value={form.mobileNumber}
                      onChange={handleFieldChange}
                      placeholder="10-digit mobile no."
                      className="yunify-input mt-1 min-h-[46px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-whatsapp" className="block text-sm font-semibold text-brand-navy">
                      WhatsApp Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="career-whatsapp"
                      name="whatsappNumber"
                      type="tel"
                      required
                      inputMode="numeric"
                      minLength={10}
                      maxLength={15}
                      value={form.whatsappNumber}
                      onChange={handleFieldChange}
                      placeholder="WhatsApp number"
                      className="yunify-input mt-1 min-h-[46px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                    />
                    <label className="mt-1.5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-blue-700">
                      <input
                        type="checkbox"
                        checked={sameAsMobile}
                        onChange={handleSameAsMobileToggle}
                        className="h-3.5 w-3.5 accent-orange-500"
                      />
                      Same as Mobile Number
                    </label>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="career-state" className="block text-sm font-semibold text-brand-navy">
                      State <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="career-state"
                      name="state"
                      required
                      autoComplete="address-level1"
                      value={form.state}
                      onChange={handleFieldChange}
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                    >
                      <option value="" disabled>
                        Select State
                      </option>
                      <optgroup label="States (29)">
                        {INDIAN_STATES.map((stateName) => (
                          <option key={stateName} value={stateName}>
                            {stateName}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Union Territories">
                        {UNION_TERRITORIES.map((utName) => (
                          <option key={utName} value={utName}>
                            {utName}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="career-district" className="block text-sm font-semibold text-brand-navy">
                      City / District <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="career-district"
                      name="district"
                      required
                      disabled={!form.state}
                      autoComplete="address-level2"
                      value={form.district}
                      onChange={handleFieldChange}
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-3.5 py-2 text-base text-brand-navy focus:border-blue-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-brand-navy/50"
                    >
                      <option value="" disabled>
                        {form.state ? 'Select District / City' : 'Select State First'}
                      </option>
                      {availableDistricts.map((districtName) => (
                        <option key={districtName} value={districtName}>
                          {districtName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="career-age" className="block text-sm font-semibold text-brand-navy">
                      Age <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="career-age"
                      name="age"
                      type="number"
                      required
                      min={18}
                      max={70}
                      inputMode="numeric"
                      value={form.age}
                      onChange={handleFieldChange}
                      placeholder="e.g. 24"
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-education" className="block text-sm font-semibold text-brand-navy">
                      Education <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="career-education"
                      name="education"
                      required
                      value={form.education}
                      onChange={handleFieldChange}
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                    >
                      {EDUCATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="career-experience" className="block text-sm font-semibold text-brand-navy">
                      Experience <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="career-experience"
                      name="experience"
                      required
                      value={form.experience}
                      onChange={handleFieldChange}
                      className="yunify-input mt-1 min-h-[48px] w-full rounded-2xl border border-brand-navy/15 bg-white px-3.5 py-2 text-base text-brand-navy focus:border-blue-600"
                    >
                      {EXPERIENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="career-resume" className="block text-sm font-semibold text-brand-navy">
                    Resume Upload <span className="text-xs font-normal text-brand-navy/55">(Optional)</span>
                  </label>
                  <label
                    htmlFor="career-resume"
                    className="mt-1 flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-2xl border border-dashed border-blue-300 bg-blue-50/40 px-4 py-2.5 text-sm text-brand-navy/80 transition hover:border-orange-400 hover:bg-orange-50/40"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Upload className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                      <span className="truncate">
                        {form.resumeFileName || 'Choose PDF / Word / Image file'}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-blue-700 shadow-sm">
                      Browse
                    </span>
                  </label>
                  <input
                    id="career-resume"
                    name="resume"
                    type="file"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleResumeChange}
                    className="visually-hidden"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[48px] w-full rounded-full bg-gradient-to-r from-blue-600 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:from-blue-700 hover:to-orange-600 disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Application...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
};
