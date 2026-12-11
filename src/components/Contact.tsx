import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { cardRevealVariant, fadeUpVariant } from '../utils/animation';
import { SocialLinks } from './SocialLinks';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_SUBJECT = 'Portfolio Contact';

function buildGmailComposeUrl(values: FormState): string {
  const base = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}`;
  const subject = encodeURIComponent(values.subject.trim() || DEFAULT_SUBJECT);
  const parts = [
    values.name.trim() ? `Name: ${values.name.trim()}` : '',
    values.email.trim() ? `Email: ${values.email.trim()}` : '',
    values.message.trim(),
  ].filter(Boolean);
  const bodyParam = parts.length > 0 ? `&body=${encodeURIComponent(parts.join('\n\n'))}` : '';
  return `${base}&su=${subject}${bodyParam}`;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'info' | 'error';
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) setStatusMessage(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before opening your email draft.',
      });
      return;
    }

    const gmailUrl = buildGmailComposeUrl(form);
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    setStatusMessage({
      type: 'info',
      text: `Gmail compose has been opened in a new tab with your message to ${PROFILE.email}. If your browser blocked the popup, click "Email Me" or "Copy Email Address".`,
    });
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = PROFILE.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      setStatusMessage({
        type: 'info',
        text: `Copied ${PROFILE.email} to your clipboard.`,
      });
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
      setStatusMessage({
        type: 'error',
        text: `Unable to copy automatically. Please copy ${PROFILE.email} directly.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#FAF7F2] text-[#19171B] py-24 sm:py-32 studio-grain"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariant}
          className="mb-14"
        >
          <p className="font-mono-tag text-xs uppercase tracking-[0.22em] text-[#CA0511] mb-3">
            08 / LET&apos;S CONNECT
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] max-w-3xl">
            Let&apos;s Create Something{' '}
            <span className="text-[#CA0511]">Beautiful.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-[#19171B]/75">
            Have an idea, collaboration or creative opportunity? Let&apos;s connect.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardRevealVariant}
            className="lg:col-span-5 rounded-[2rem] bg-[#19171B] text-[#FAF7F2] p-8 sm:p-10 shadow-[0_24px_60px_rgba(25,23,27,0.14)] space-y-8"
          >
            <div>
              <p className="font-mono-tag text-[11px] uppercase tracking-[0.18em] text-[#E89BAE] mb-2">
                Creative Studio Contact
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">{PROFILE.name}</h3>
              <p className="font-display font-medium text-base sm:text-lg text-[#E6DDF7] mt-1.5">
                Graphic Designer · Creative Designer
              </p>
            </div>

            <div className="space-y-5 border-t border-white/12 pt-6">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E6DDF7]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-white/50">
                    Location
                  </p>
                  <p className="text-sm sm:text-base text-[#FAF7F2] mt-0.5">
                    {PROFILE.shortLocation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E89BAE]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-white/50">
                    Email
                  </p>
                  <a
                    href={buildGmailComposeUrl(INITIAL_FORM)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-all text-sm sm:text-base text-[#FAF7F2] hover:text-[#E6DDF7] underline decoration-white/25 underline-offset-4 mt-0.5"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildGmailComposeUrl(form)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="magnetic"
                className="inline-flex items-center gap-2 rounded-full bg-[#CA0511] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#e10a18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6DDF7]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#E6DDF7]" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
            {copied && (
              <p
                role="status"
                aria-live="polite"
                className="text-xs font-mono-tag text-[#E6DDF7]"
              >
                Copied {PROFILE.email} to clipboard.
              </p>
            )}

            <div className="border-t border-white/12 pt-6 space-y-3">
              <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-white/50">
                Social Profiles
              </p>
              <SocialLinks variant="contact" />
            </div>
          </motion.div>

          {/* Contact Form (Gmail compose integration, no backend) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardRevealVariant}
            className="lg:col-span-7 rounded-[2rem] bg-white border border-[#19171B]/10 p-7 sm:p-10 shadow-[0_16px_45px_rgba(25,23,27,0.06)]"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tag text-[11px] uppercase tracking-[0.14em] text-[#19171B]/75 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-2xl border bg-[#FAF7F2] px-4 py-3.5 text-sm text-[#19171B] placeholder:text-[#19171B]/40 focus:outline-none focus:ring-2 transition-colors ${
                      errors.name
                        ? 'border-[#CA0511] focus:ring-[#CA0511]/30'
                        : 'border-[#19171B]/15 focus:border-[#19171B] focus:ring-[#C5B0F0]/40'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-[#CA0511]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tag text-[11px] uppercase tracking-[0.14em] text-[#19171B]/75 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-2xl border bg-[#FAF7F2] px-4 py-3.5 text-sm text-[#19171B] placeholder:text-[#19171B]/40 focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? 'border-[#CA0511] focus:ring-[#CA0511]/30'
                        : 'border-[#19171B]/15 focus:border-[#19171B] focus:ring-[#C5B0F0]/40'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-[#CA0511]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tag text-[11px] uppercase tracking-[0.14em] text-[#19171B]/75 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Creative collaboration or inquiry"
                  className={`w-full rounded-2xl border bg-[#FAF7F2] px-4 py-3.5 text-sm text-[#19171B] placeholder:text-[#19171B]/40 focus:outline-none focus:ring-2 transition-colors ${
                    errors.subject
                      ? 'border-[#CA0511] focus:ring-[#CA0511]/30'
                      : 'border-[#19171B]/15 focus:border-[#19171B] focus:ring-[#C5B0F0]/40'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-[#CA0511]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tag text-[11px] uppercase tracking-[0.14em] text-[#19171B]/75 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your creative idea or opportunity..."
                  className={`w-full rounded-2xl border bg-[#FAF7F2] px-4 py-3.5 text-sm text-[#19171B] placeholder:text-[#19171B]/40 focus:outline-none focus:ring-2 transition-colors resize-y ${
                    errors.message
                      ? 'border-[#CA0511] focus:ring-[#CA0511]/30'
                      : 'border-[#19171B]/15 focus:border-[#19171B] focus:ring-[#C5B0F0]/40'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#CA0511]">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-2xl p-4 text-sm ${
                    statusMessage.type === 'error'
                      ? 'bg-[#CA0511]/10 text-[#CA0511] border border-[#CA0511]/25'
                      : 'bg-[#EDE6FA] text-[#19171B] border border-[#C5B0F0]'
                  }`}
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#19171B]/55">
                  Submitting validates your message and opens Gmail compose in a new tab.
                </p>
                <button
                  type="submit"
                  data-cursor="magnetic"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#19171B] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-all duration-300 hover:bg-[#CA0511] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA0511]"
                >
                  <Send className="h-4 w-4" />
                  <span>Open in Gmail</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
