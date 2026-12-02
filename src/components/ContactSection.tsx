import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE_CONFIG } from '../data/portfolioData';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'error' | 'info';
    text: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setStatusMessage({
        type: 'error',
        text: `Could not copy automatically. Email address: ${PROFILE_CONFIG.email}`,
      });
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `To: ${PROFILE_CONFIG.email}\nFrom: ${values.name.trim()} (${values.email.trim()})\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Clipboard access was blocked by the browser. Please use the Open Email App button.',
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMailtoHref(null);
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields before composing your email.',
      });
      return;
    }

    const encodedSubject = encodeURIComponent(values.subject.trim());
    const encodedBody = encodeURIComponent(
      `Hi Mahalakshmi,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n(${values.email.trim()})`
    );
    const constructedMailto = `mailto:${PROFILE_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setMailtoHref(constructedMailto);
    setStatusMessage({
      type: 'info',
      text: 'No backend email server is configured, so your default email client is being opened with this pre-filled message. If your browser blocks mail links, use the direct link or copy button below.',
    });

    window.location.href = constructedMailto;
  };

  const updateField = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <SectionHeading
            indexNumber="09"
            eyebrow="Contact"
            title="Let's connect on internships, projects, and collaborations."
            description="Reach out directly via email, phone, or social profiles, or compose a validated message below."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Direct Contact Channels */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6">
                <p className="text-xs font-medium text-slate-400">
                  Direct Contact
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">
                  {PROFILE_CONFIG.name}
                </h3>

                <div className="mt-6 space-y-4">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0B0D14]/70 p-4">
                    <a
                      href={`mailto:${PROFILE_CONFIG.email}`}
                      className="flex min-w-0 items-center gap-3 text-sm text-slate-200 transition-colors hover:text-white"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-[#A78BFA]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="truncate font-mono text-xs sm:text-sm">
                        {PROFILE_CONFIG.email}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#141824] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <a
                    href={PROFILE_CONFIG.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0B0D14]/70 p-4 text-sm text-slate-200 transition-colors hover:border-[#56D6FF]/40 hover:text-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141824] text-[#56D6FF]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] text-slate-400">Phone</p>
                      <p className="font-mono text-sm tabular-nums text-white">
                        {PROFILE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </a>
                </div>

                {/* Social Profiles */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
                  <a
                    href={PROFILE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between rounded-xl border border-white/10 bg-[#0B0D14]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#56D6FF]/50 hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <FaLinkedinIn className="h-4 w-4 text-[#56D6FF]" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#56D6FF]" />
                  </a>

                  <a
                    href={PROFILE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between rounded-xl border border-white/10 bg-[#0B0D14]/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#A78BFA]/50 hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <FaGithub className="h-4 w-4 text-[#A78BFA]" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#A78BFA]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Validated Contact Form with Honest Mailto Composition */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#141824] p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-semibold text-white">
                Compose a Message
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Validates your inquiry and opens a pre-addressed email draft to{' '}
                <span className="font-mono text-slate-300">
                  {PROFILE_CONFIG.email}
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Recruiter or collaborator name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#A78BFA] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@organization.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#A78BFA] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="Internship opportunity, project inquiry, or collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#A78BFA] focus:outline-none"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share details about the role, project, or conversation..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0B0D14] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#A78BFA] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`rounded-xl border p-4 text-xs leading-relaxed ${
                      statusMessage.type === 'error'
                        ? 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                        : 'border-[#56D6FF]/35 bg-[#56D6FF]/10 text-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          statusMessage.type === 'error'
                            ? 'text-rose-300'
                            : 'text-[#56D6FF]'
                        }`}
                      />
                      <span>{statusMessage.text}</span>
                    </div>

                    {mailtoHref && (
                      <div className="mt-3 flex flex-wrap items-center gap-3 pl-6">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#56D6FF] px-3 py-1.5 text-xs font-semibold text-[#0B0D14] transition-opacity hover:opacity-90"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0D14] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/30"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Draft Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#A78BFA] px-6 py-3 text-sm font-semibold text-[#0B0D14] transition-colors hover:bg-[#B89EFF]"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>
              </form>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
