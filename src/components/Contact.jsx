import { useState } from 'react';
import { Mail, ChevronDown } from 'lucide-react';
import ActionButtonPair from './ActionButtonPair';

const CONTACT_EMAIL = 'bluepeakrules@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const SERVICE_OPTIONS = [
  'Web Design & Development',
  'AI Motion & Video',
  'Identity & Brand Systems',
  'Full Brand & Web Launch',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  service: '',
  projectDetails: '',
  botcheck: '',
};

/**
 * Contact section with React input validation and an external form-service
 * integration hook (Formspree, EmailJS, or custom API endpoint).
 */
export default function Contact({ nameInputRef, onBookCall, onSubmitInquiry }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (data) => {
    const nextErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.service) {
      nextErrors.service = 'Please choose a service.';
    }

    if (!data.projectDetails.trim() || data.projectDetails.trim().length < 10) {
      nextErrors.projectDetails = 'Please share a brief summary (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    const cleanedPayload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      service: formData.service,
      projectDetails: formData.projectDetails.trim(),
    };

    if (typeof onSubmitInquiry === 'function') {
      await onSubmitInquiry(cleanedPayload);
    }

    if (!WEB3FORMS_KEY) {
      setSubmitStatus({ type: 'error', message: 'Form is not configured yet. Please try again later.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New project inquiry from ${cleanedPayload.fullName}`,
          from_name: 'Bluepeak Website',
          replyto: cleanedPayload.email,
          full_name: cleanedPayload.fullName,
          email: cleanedPayload.email,
          service: cleanedPayload.service,
          message: cleanedPayload.projectDetails,
          botcheck: formData.botcheck,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Submission failed');
      }

      setFormData(INITIAL_FORM);
      setErrors({});
      setSubmitStatus({ type: 'success', message: 'Thanks! Your inquiry was sent successfully.' });
    } catch {
      setSubmitStatus({ type: 'error', message: 'Something went wrong. Please try again or email us directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-box glass-surface glass-surface--elevated reveal">
          <div className="contact-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bracket">[</span>
                <span>START A CONVERSATION</span>
                <span className="eyebrow-bracket">]</span>
              </div>

              <h2 className="contact-heading">
                Have an Idea?
                <br />
                Let&apos;s Make It Real.
              </h2>

              <p className="contact-description">
                Whether you&apos;re launching a startup, publishing a book, or
                building your business online, we&apos;d love to hear what
                you&apos;re working on.
              </p>

              <hr className="contact-divider" />

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="contact-email-link"
              >
                <Mail
                  size={17}
                  strokeWidth={1.8}
                  className="contact-email-icon"
                  aria-hidden="true"
                />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <input
                  type="checkbox"
                  name="botcheck"
                  value={formData.botcheck}
                  checked={Boolean(formData.botcheck)}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, botcheck: event.target.checked ? 'checked' : '' }))
                  }
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="contact-row-two">
                  <div className="form-field">
                    <label htmlFor="contact-full-name" className="form-label">
                      Full Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Bluepeak"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                    />
                    {errors.fullName && (
                      <span className="form-error" role="alert">
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Bluepeakrules@gmail.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  />
                  {errors.email && (
                    <span className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-service" className="form-label">
                  What service do you need?
                </label>
                <div className="form-select-wrap">
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    className={`form-select ${
                      !formData.service ? 'form-select--placeholder' : ''
                    } ${errors.service ? 'form-input--error' : ''}`}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.8}
                    className="form-select-chevron"
                    aria-hidden="true"
                  />
                </div>
                {errors.service && (
                  <span className="form-error" role="alert">
                    {errors.service}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-project" className="form-label">
                  Tell us about your project
                </label>
                <textarea
                  id="contact-project"
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleChange}
                  placeholder="Share your goals, timeline, and what you're looking to build..."
                  aria-invalid={Boolean(errors.projectDetails)}
                  className={`form-textarea ${
                    errors.projectDetails ? 'form-input--error' : ''
                  }`}
                />
                {errors.projectDetails && (
                  <span className="form-error" role="alert">
                    {errors.projectDetails}
                  </span>
                )}
              </div>

              {submitStatus && (
                <div
                  className={submitStatus.type === 'error' ? 'form-error' : 'form-status'}
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <div className="contact-actions">
                <button type="submit" className="btn-pill" disabled={isSubmitting}>
                  Send Project Inquiry
                </button>
                <ActionButtonPair
                  label="Book A Call"
                  onClick={onBookCall}
                  ariaLabel="Book a call"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
