import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [lastPayload, setLastPayload] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const channels = [
    {
      label: 'Email',
      value: PROFILE.links.email,
      href: `mailto:${PROFILE.links.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      label: 'WhatsApp',
      value: PROFILE.links.whatsappDisplay,
      href: PROFILE.links.whatsapp,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'GitHub',
      value: PROFILE.links.githubHandle,
      href: PROFILE.links.github,
      icon: GithubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: PROFILE.links.linkedinHandle,
      href: PROFILE.links.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      label: 'Instagram',
      value: PROFILE.links.instagramHandle,
      href: PROFILE.links.instagram,
      icon: InstagramIcon,
      external: true,
    },
  ];

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Silakan masukkan nama Anda (minimal 2 karakter).';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Silakan masukkan alamat email Anda.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Silakan masukkan format alamat email yang valid.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Silakan isi subjek pesan secara singkat.';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      nextErrors.message = 'Silakan tulis pesan minimal 15 karakter.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLastPayload({ ...form });
    setSubmitted(true);
    setErrors({});
    setForm(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const mailtoDispatchHref = lastPayload
    ? `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(
        lastPayload.subject
      )}&body=${encodeURIComponent(
        `Dari: ${lastPayload.name} (${lastPayload.email})\n\n${lastPayload.message}`
      )}`
    : `mailto:${PROFILE.links.email}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#0C0E10]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="KONTAK"
          title="Hubungi Saya"
          description="Silakan hubungi saya untuk kesempatan magang, diskusi proyek web, atau kolaborasi."
        />

        <h3 id="contact-heading" className="sr-only">
          Saluran Kontak dan Formulir Pesan
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Left Column: Open Hairline Direct Channels (asymmetrical contrast with elevated form) */}
          <Reveal className="lg:col-span-5 space-y-6 min-w-0">
            <div>
              <div className="pb-3 border-b border-[#262B33] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#67B7B2]">
                  Saluran Langsung
                </span>
                <span className="font-mono text-[11px] text-[#6E7580]">
                  WIB (UTC+7)
                </span>
              </div>

              <ul className="divide-y divide-[#262B33] border-b border-[#262B33]">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li
                      key={channel.label}
                      className="flex items-center justify-between gap-2.5 sm:gap-3 py-3.5 transition-colors"
                    >
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1 group py-0.5"
                      >
                        <div className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#13161A] border border-[#262B33] group-hover:border-[#D97745] group-hover:-translate-y-0.5 flex items-center justify-center shrink-0 transition-all duration-200">
                          <Icon
                            className="w-4 h-4 text-[#67B7B2]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7580]">
                            {channel.label}
                          </p>
                          <p className="text-[0.85rem] sm:text-sm font-medium text-[#F3F4F2] group-hover:text-[#67B7B2] transition-colors truncate">
                            {channel.value}
                          </p>
                        </div>
                      </a>

                      {channel.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Salin alamat email"
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono text-[#A1A7B0] hover:text-[#F3F4F2] bg-[#13161A] border border-[#262B33] hover:border-[#373E4A] active:scale-95 transition-all duration-200 shrink-0 cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#34D399]" />
                              <span className="text-[#34D399]">Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="text-sm text-[#A1A7B0] leading-relaxed">
              Berdomisili di <strong className="text-[#F3F4F2] font-medium">{PROFILE.location}</strong>.
              Tersedia untuk kolaborasi jarak jauh (remote), proyek pengembangan web, maupun magang on-site atau hybrid.
            </p>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7 min-w-0">
            <div className="bg-[#13161A] border border-[#262B33] rounded-xl overflow-hidden shadow-lg shadow-black/20">
              <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-[#191D23] border-b border-[#262B33] flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#67B7B2]">
                  Kirim Pesan
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] text-[#6E7580]">
                  Balasan via email
                </span>
              </div>

              {submitted && lastPayload ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 sm:p-8 space-y-5"
                >
                  <div className="flex items-start gap-3 sm:gap-3.5 p-4 sm:p-5 rounded bg-[#0C0E10] border border-[#D97745]/50">
                    <CheckCircle2
                      className="w-5 h-5 text-[#67B7B2] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h4 className="font-display text-lg font-semibold text-[#F3F4F2]">
                        Pesan Siap Dikirim
                      </h4>
                      <p className="mt-1.5 text-sm text-[#A1A7B0] leading-relaxed">
                        Terima kasih, <span className="text-[#F3F4F2] font-medium">{lastPayload.name}</span>.
                        Pesan Anda telah tervalidasi dan disiapkan. Anda dapat langsung membukanya di aplikasi email melalui tombol di bawah atau mengirim pesan lainnya.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded bg-[#191D23] border border-[#262B33] text-xs font-mono space-y-1.5 text-[#A1A7B0] break-words">
                    <p>
                      <span className="text-[#6E7580]">DARI:</span> {lastPayload.name} &lt;{lastPayload.email}&gt;
                    </p>
                    <p>
                      <span className="text-[#6E7580]">SUBJEK:</span> {lastPayload.subject}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={mailtoDispatchHref}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Buka di Aplikasi Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded text-sm font-medium bg-[#191D23] text-[#F3F4F2] border border-[#262B33] hover:border-[#67B7B2] transition-colors cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-4 sm:p-8 space-y-4 sm:space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A7B0] mb-2"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Nama Anda"
                        className={`w-full min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-lg text-base sm:text-sm bg-[#0C0E10] text-[#F3F4F2] placeholder:text-[#6E7580] border transition-all duration-200 focus:outline-none focus:border-[#67B7B2] focus:ring-2 focus:ring-[#67B7B2]/15 ${
                          errors.name ? 'border-red-400/80' : 'border-[#262B33]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A7B0] mb-2"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="nama@perusahaan.com"
                        className={`w-full min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-lg text-base sm:text-sm bg-[#0C0E10] text-[#F3F4F2] placeholder:text-[#6E7580] border transition-all duration-200 focus:outline-none focus:border-[#67B7B2] focus:ring-2 focus:ring-[#67B7B2]/15 ${
                          errors.email ? 'border-red-400/80' : 'border-[#262B33]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A7B0] mb-2"
                    >
                      Subjek
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Kesempatan magang, diskusi proyek, atau kolaborasi"
                      className={`w-full min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-lg text-base sm:text-sm bg-[#0C0E10] text-[#F3F4F2] placeholder:text-[#6E7580] border transition-all duration-200 focus:outline-none focus:border-[#67B7B2] focus:ring-2 focus:ring-[#67B7B2]/15 ${
                        errors.subject ? 'border-red-400/80' : 'border-[#262B33]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A7B0] mb-2"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tuliskan detail proyek, tim, atau kesempatan magang yang ingin Anda diskusikan..."
                      className={`w-full px-3.5 sm:px-4 py-3 rounded-lg text-base sm:text-sm bg-[#0C0E10] text-[#F3F4F2] placeholder:text-[#6E7580] border transition-all duration-200 resize-y focus:outline-none focus:border-[#67B7B2] focus:ring-2 focus:ring-[#67B7B2]/15 ${
                        errors.message ? 'border-red-400/80' : 'border-[#262B33]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4">
                    <p className="text-xs text-[#6E7580]">
                      Pesan akan diteruskan langsung ke {PROFILE.links.email}
                    </p>
                    <button
                      type="submit"
                      className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#D97745]/25 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    >
                      <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      <span>Kirim Pesan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
