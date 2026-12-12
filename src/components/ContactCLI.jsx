import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MOTION_EASE, VIEWPORT_ONCE } from '../constants/motion';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Recruiter-First "Hire Me" & Interview Scheduling Section.
 * - Submits recruiter messages directly to satyshivansh39@gmail.com via FormSubmit AJAX.
 * - Provides direct `mailto:satyshivansh39@gmail.com` links (pre-filled with role & message)
 *   that open the user's native Mail/Gmail app cleanly on mobile & desktop.
 */
export default function ContactCLI() {
  const shouldReduceMotion = useReducedMotion();
  const { contact, hero } = portfolioData;

  const [selectedRole, setSelectedRole] = useState(contact.roleOptions[0]);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
    if (submitStatus) setSubmitStatus(null);
  };

  const getEmailFields = () => {
    const subject = `Interview / ${selectedRole} Opportunity — ${
      form.company.trim() || form.name.trim() || 'Hiring Inquiry'
    }`;
    const body = [
      `Hi Saty,`,
      '',
      form.message.trim() ||
        `We are interested in discussing a ${selectedRole} opportunity with you.`,
      '',
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');
    return { subject, body };
  };

  const buildGmailHref = () => {
    const { subject, body } = getEmailFields();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      contact.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid work email.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please share a brief note about the role or interview.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSending(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${contact.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Portfolio Inquiry: ${selectedRole} from ${form.name.trim()}`,
            _replyto: form.email.trim(),
            _template: 'table',
            _captcha: 'false',
            role: selectedRole,
            name: form.name.trim(),
            company: form.company.trim() || 'Not specified',
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitStatus('success');
      setForm({ name: '', company: '', email: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-canvas py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Candidate Readiness & Direct Recruiter Contact */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: MOTION_EASE.snappy }}
            className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-accent uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                <span>{contact.availabilityBadge}</span>
              </span>

              <h2
                id="contact-heading"
                className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
              >
                {contact.titlePrefix}
                <em className="font-serif text-[1.12em] font-normal italic">
                  {contact.titleItalic}
                </em>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {contact.subtitle}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-line py-5">
                {contact.snapshot.map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <dt className="font-mono text-[10px] tracking-widest text-muted uppercase">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-4 py-3 transition-colors hover:border-accent/50">
                  <a
                    href={buildGmailHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open Gmail to email ${contact.email}`}
                    className="flex min-w-0 items-center gap-3 text-ink hover:text-accent"
                  >
                    <Mail size={16} className="shrink-0 text-accent" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {contact.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[10px] text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {copied ? <Check size={12} className="text-accent" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3 text-ink transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Phone size={16} className="shrink-0 text-accent" />
                  <span className="font-mono text-xs sm:text-sm">
                    {contact.phone}
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={hero.secondaryCta.href}
                download={hero.secondaryCta.downloadName}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                <Download size={13} />
                <span>Download Resume</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Linkedin size={15} />
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github size={15} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Recruiter Interview & Role Inquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE.snappy }}
            className="rounded-2xl border border-line bg-card p-6 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-line pb-5">
              <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Hire Saty or schedule an interview
              </h3>
              <p className="mt-1 text-sm text-muted">
                Messages deliver directly to{' '}
                <a
                  href={buildGmailHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  {contact.email}
                </a>
                .
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Single-Row Role Intent Pills */}
              <div>
                <p className="mb-2.5 font-mono text-[11px] tracking-wider text-muted uppercase">
                  Role you&apos;re hiring for
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {contact.roleOptions.map((role) => {
                    const active = selectedRole === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                          active
                            ? 'border-accent bg-accent font-semibold text-accent-ink'
                            : 'border-line bg-canvas text-muted hover:border-line-strong hover:text-ink'
                        }`}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="recruiter-name"
                    className="block font-mono text-[11px] tracking-wider text-ink uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="recruiter-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="e.g. Ananya Sharma"
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 font-mono text-xs text-accent">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="recruiter-company"
                    className="block font-mono text-[11px] tracking-wider text-ink uppercase"
                  >
                    Company / Team
                  </label>
                  <input
                    id="recruiter-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="e.g. Tech Studio, Noida"
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="recruiter-email"
                  className="block font-mono text-[11px] tracking-wider text-ink uppercase"
                >
                  Work Email
                </label>
                <input
                  id="recruiter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="recruiter@company.com"
                  className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 font-mono text-xs text-accent">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="recruiter-message"
                  className="block font-mono text-[11px] tracking-wider text-ink uppercase"
                >
                  Role Details or Interview Slot
                </label>
                <textarea
                  id="recruiter-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  placeholder={`Hi Saty, we'd like to discuss a ${selectedRole} opening on our team...`}
                  className="mt-1.5 w-full resize-y rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 font-mono text-xs text-accent">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit + Direct Gmail Compose Link */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-semibold text-accent-ink transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Interview Request</span>
                      <Send size={14} />
                    </>
                  )}
                </button>

                <a
                  href={buildGmailHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-accent"
                >
                  <span>Open Gmail ({contact.email})</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              {submitStatus === 'success' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-2 rounded-xl border border-accent/35 bg-accent/10 px-4 py-3 font-mono text-xs text-ink"
                >
                  <Check size={14} className="shrink-0 text-accent" />
                  <span>
                    Sent to {contact.email}! I will respond to your {selectedRole} inquiry within 24 hours.
                  </span>
                </p>
              )}

              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 font-mono text-xs text-ink"
                >
                  <span className="inline-flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0 text-accent" />
                    <span>Could not reach mail relay right now.</span>
                  </span>
                  <a
                    href={buildGmailHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-accent underline underline-offset-4"
                  >
                    <span>Open Gmail</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
