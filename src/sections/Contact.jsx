import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import {
  GmailIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '../components/SocialBrandIcons';
import { services } from '../data/services';
import { buildInquiryWhatsAppUrl, getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion';

const inputBase =
  'w-full rounded-xl border border-white/15 bg-[#090909]/85 px-3.5 py-2.5 text-sm text-white placeholder-[#A1A1AA]/55 transition-all duration-200 focus:border-[#FF6B2C] focus:bg-[#090909] focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,107,44,0.16)] sm:px-4 sm:py-3.5 sm:text-base';

export default function Contact({ preselectedService = '' }) {
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      serviceRequired: preselectedService || '',
      projectBudget: '',
      customBudget: '',
      projectDescription: '',
    },
  });

  const selectedBudget = watch('projectBudget');

  useEffect(() => {
    if (preselectedService) {
      setValue('serviceRequired', preselectedService, { shouldValidate: true });
    }
  }, [preselectedService, setValue]);

  const onSubmit = async (formData) => {
    setSubmitState({ status: 'idle', message: '' });
    const resolvedBudget =
      formData.projectBudget === 'custom'
        ? `₹${String(formData.customBudget || '').replace(/^₹\s*/, '').trim()}`
        : formData.projectBudget;

    const payload = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      serviceRequired: formData.serviceRequired,
      projectBudget: resolvedBudget,
      projectDescription: formData.projectDescription,
    };

    const whatsappRedirectUrl = buildInquiryWhatsAppUrl(payload);

    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to send your inquiry right now. Please try again.'
        );
      }

      setSubmitState({
        status: 'success',
        message:
          result.message ||
          'Thank you! Redirecting you to WhatsApp to complete your inquiry.',
        whatsappUrl: whatsappRedirectUrl,
      });
      reset();

      const opened = window.open(whatsappRedirectUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = whatsappRedirectUrl;
      }
    } catch (_error) {
      setSubmitState({
        status: 'success',
        message: 'Redirecting you to WhatsApp with your project inquiry details...',
        whatsappUrl: whatsappRedirectUrl,
      });

      const opened = window.open(whatsappRedirectUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = whatsappRedirectUrl;
      }
    }
  };

  return (
    <section id="contact" className="bg-[#111111]/40 py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-14">
          {/* Left Contact Info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Start a Project"
              title="HAVE A PROJECT IN MIND?"
              highlightWord="MIND?"
              subtitle="Let's turn your idea into something extraordinary."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_PREMIUM }}
              className="mt-8 hidden space-y-4 lg:block"
            >
              {/* Business Email */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex min-h-[64px] items-center gap-4 rounded-2xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#EA4335]/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                  <GmailIcon className="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    Email Us
                  </p>
                  <p className="truncate font-display text-base font-semibold text-white">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>

              {/* WhatsApp Contact Button */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center gap-4 rounded-2xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#25D366]/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                  <WhatsAppIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    WhatsApp
                  </p>
                  <p className="font-display text-base font-semibold text-white">
                    Chat Directly on WhatsApp
                  </p>
                </div>
              </a>

              {/* Instagram Link */}
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[64px] items-center gap-4 rounded-2xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#DD2A7B]/50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                  <InstagramIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    Instagram
                  </p>
                  <p className="font-display text-base font-semibold text-white">
                    Follow @thewebcraft30
                  </p>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="relative overflow-hidden rounded-2xl border border-[#FF6B2C]/30 bg-gradient-to-b from-[#1B1411]/95 via-[#131110]/95 to-[#0D0D0D]/95 p-4 shadow-[0_0_50px_rgba(255,107,44,0.12)] backdrop-blur-xl sm:rounded-3xl sm:p-8"
            >
              {/* Top glowing orange accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#FF6B2C] to-transparent"
              />

              {/* Compact Form Console Header */}
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 sm:mb-6 sm:pb-4">
                <div>
                  <p className="font-display text-sm font-bold text-white sm:text-base">
                    Project Inquiry Brief
                  </p>
                  <p className="text-[11px] text-[#A1A1AA] sm:text-xs">
                    Share your details — connects directly to WhatsApp
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B2C]/35 bg-[#FF6B2C]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FF6B2C] sm:text-[11px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6B2C]" aria-hidden="true" />
                  Live
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="mb-1 block text-xs font-medium text-white sm:mb-2 sm:text-sm">
                    Full Name <span className="text-[#FF6B2C]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="John Doe"
                    autoComplete="name"
                    className={inputBase}
                    {...register('fullName', {
                      required: 'Full name is required',
                      minLength: { value: 2, message: 'Enter at least 2 characters' },
                    })}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="mb-1 block text-xs font-medium text-white sm:mb-2 sm:text-sm">
                    Email Address <span className="text-[#FF6B2C]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    className={inputBase}
                    {...register('email', {
                      required: 'Email address is required',
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: 'Please enter a valid email address',
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="mb-1 block text-xs font-medium text-white sm:mb-2 sm:text-sm">
                    Phone Number <span className="text-[#FF6B2C]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    className={inputBase}
                    {...register('phone', {
                      required: 'Phone number is required',
                      minLength: { value: 7, message: 'Enter a valid phone number' },
                    })}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="mb-1 block text-xs font-medium text-white sm:mb-2 sm:text-sm"
                  >
                    Service Required <span className="text-[#FF6B2C]">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    className={inputBase}
                    {...register('serviceRequired', {
                      required: 'Please select a service',
                    })}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other / Custom Inquiry">Other / Custom Inquiry</option>
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.serviceRequired.message}
                    </p>
                  )}
                </div>

                {/* Project Budget (INR + Custom Amount) */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="projectBudget"
                    className="mb-1 block text-xs font-medium text-white sm:mb-2 sm:text-sm"
                  >
                    Project Budget (INR) <span className="text-[#FF6B2C]">*</span>
                  </label>
                  <select
                    id="projectBudget"
                    className={inputBase}
                    {...register('projectBudget', {
                      required: 'Please select an estimated budget',
                    })}
                  >
                    <option value="">Select estimated budget (₹)</option>
                    {siteConfig.budgetRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                    <option value="custom">Custom Amount (Enter your own ₹ budget)</option>
                  </select>
                  {errors.projectBudget && (
                    <p className="mt-1 text-xs text-red-400">{errors.projectBudget.message}</p>
                  )}

                  {selectedBudget === 'custom' && (
                    <div className="mt-2.5">
                      <div className="relative">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#FF6B2C]"
                        >
                          ₹
                        </span>
                        <input
                          id="customBudget"
                          type="text"
                          inputMode="numeric"
                          placeholder="Enter your budget amount (e.g. 25,000)"
                          className={`${inputBase} pl-8 sm:pl-9`}
                          {...register('customBudget', {
                            validate: (val) =>
                              selectedBudget !== 'custom' ||
                              String(val || '').trim().length > 0 ||
                              'Please enter your custom budget amount',
                          })}
                        />
                      </div>
                      {errors.customBudget && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.customBudget.message}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Project Description */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="projectDescription"
                    className="mb-1 block text-xs font-medium text-white sm:mb-2 sm:text-sm"
                  >
                    Project Description <span className="text-[#FF6B2C]">*</span>
                  </label>
                  <textarea
                    id="projectDescription"
                    rows={3}
                    placeholder="Tell us about your business, goals, and what you'd like to build..."
                    className={inputBase}
                    {...register('projectDescription', {
                      required: 'Please describe your project',
                      minLength: {
                        value: 10,
                        message: 'Please write at least 10 characters',
                      },
                    })}
                  />
                  {errors.projectDescription && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.projectDescription.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Banner */}
              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <p>{submitState.message}</p>
                  </div>
                  {submitState.whatsappUrl && (
                    <a
                      href={submitState.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-8 inline-flex items-center gap-1.5 font-semibold text-[#FF6B2C] underline underline-offset-4 hover:text-[#FF7E47]"
                    >
                      Continue to WhatsApp (+91 87584 49857)
                    </a>
                  )}
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{submitState.message}</p>
                </div>
              )}

              <div className="mt-4 sm:mt-6">
                <Button
                  type="submit"
                  size="md"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#FF6B2C] to-[#FF854D] shadow-[0_8px_28px_rgba(255,107,44,0.35)] hover:from-[#FF7E47] hover:to-[#FF9564]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      Send Project Inquiry
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
