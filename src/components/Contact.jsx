import { Suspense, lazy, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from '../context/useRouter';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GsapStaggerGroup } from './GsapEffects';
const LocationGlobe3D = lazy(() =>
  import('./LocationGlobe3D').then((m) => ({ default: m.LocationGlobe3D }))
);
import { HairlineDraw, MagneticAction, MaskLine } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot anti-bot
};

const FIELD_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 120 },
  subject: { min: 3, max: 120 },
  message: { min: 15, max: 1000 },
};

const TOPIC_PRESETS = [
  { label: 'Magang', value: 'Kesempatan Magang Web Developer' },
  { label: 'Proyek Web', value: 'Diskusi Proyek Aplikasi Web' },
  { label: 'Kolaborasi', value: 'Kolaborasi Pengembangan Sistem' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const stripControlChars = (value, { allowNewline = false } = {}) => {
  let result = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (allowNewline && code === 10) {
      result += '\n';
    } else if (code < 32 || code === 127) {
      if (!allowNewline) result += ' ';
    } else {
      result += value[i];
    }
  }
  return result;
};

const sanitizeSingleLine = (value, maxLength) =>
  stripControlChars(value, { allowNewline: false })
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);

const sanitizeMessage = (value, maxLength) =>
  stripControlChars(value.replace(/\r\n?/g, '\n'), { allowNewline: true })
    .trim()
    .slice(0, maxLength);

function buildProjectDemoPrefill(project) {
  return {
    subject: `Permintaan Demo: ${project.name}`.slice(0, FIELD_LIMITS.subject.max),
    message: `Halo Ammar, saya tertarik melihat demo proyek ${project.name} (${project.type}). Berikut kebutuhan atau jadwal diskusi yang saya usulkan:\n\n`.slice(
      0,
      FIELD_LIMITS.message.max
    ),
  };
}

export function Contact({ standalone = false }) {
  const { search, navigate } = useRouter();

  const requestedProject = useMemo(() => {
    const params = new URLSearchParams(search);
    const projectId = params.get('proyek');
    if (!projectId) return null;
    return PROJECTS.find((item) => item.id === projectId) || null;
  }, [search]);

  const requestedProjectId = requestedProject?.id || null;
  const [syncedProjectId, setSyncedProjectId] = useState(requestedProjectId);
  const [form, setForm] = useState(() => {
    if (!requestedProject) return INITIAL_FORM;
    return { ...INITIAL_FORM, ...buildProjectDemoPrefill(requestedProject) };
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState('idle'); // 'idle' | 'sent' | 'activation' | 'fallback'
  const [deliveryNote, setDeliveryNote] = useState('');
  const [lastPayload, setLastPayload] = useState(null);
  const [copyStatus, setCopyStatus] = useState('idle');
  const [messageCopyStatus, setMessageCopyStatus] = useState('idle');

  if (requestedProjectId !== syncedProjectId) {
    setSyncedProjectId(requestedProjectId);
    if (requestedProject) {
      const prefill = buildProjectDemoPrefill(requestedProject);
      setForm((prev) => ({
        ...prev,
        subject: prefill.subject,
        message: prefill.message,
      }));
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.subject;
        delete copy.message;
        return copy;
      });
      setSubmitted(false);
    }
  }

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
    const cleanName = sanitizeSingleLine(values.name, FIELD_LIMITS.name.max);
    const cleanEmail = sanitizeSingleLine(values.email, FIELD_LIMITS.email.max);
    const cleanSubject = sanitizeSingleLine(values.subject, FIELD_LIMITS.subject.max);
    const cleanMessage = sanitizeMessage(values.message, FIELD_LIMITS.message.max);

    if (!cleanName || cleanName.length < FIELD_LIMITS.name.min) {
      nextErrors.name = `Silakan masukkan nama Anda (minimal ${FIELD_LIMITS.name.min} karakter).`;
    } else if (values.name.length > FIELD_LIMITS.name.max) {
      nextErrors.name = `Nama maksimal ${FIELD_LIMITS.name.max} karakter.`;
    }

    if (!cleanEmail) {
      nextErrors.email = 'Silakan masukkan alamat email Anda.';
    } else if (cleanEmail.length > FIELD_LIMITS.email.max) {
      nextErrors.email = `Email maksimal ${FIELD_LIMITS.email.max} karakter.`;
    } else if (!EMAIL_PATTERN.test(cleanEmail)) {
      nextErrors.email = 'Silakan masukkan format alamat email yang valid.';
    }

    if (!cleanSubject || cleanSubject.length < FIELD_LIMITS.subject.min) {
      nextErrors.subject = `Silakan isi subjek pesan (minimal ${FIELD_LIMITS.subject.min} karakter).`;
    } else if (values.subject.length > FIELD_LIMITS.subject.max) {
      nextErrors.subject = `Subjek maksimal ${FIELD_LIMITS.subject.max} karakter.`;
    }

    if (!cleanMessage || cleanMessage.length < FIELD_LIMITS.message.min) {
      nextErrors.message = `Silakan tulis pesan minimal ${FIELD_LIMITS.message.min} karakter.`;
    } else if (values.message.length > FIELD_LIMITS.message.max) {
      nextErrors.message = `Pesan maksimal ${FIELD_LIMITS.message.max} karakter.`;
    }

    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const limit = FIELD_LIMITS[field]?.max;
    const rawValue = e.target.value;
    const value = limit ? rawValue.slice(0, limit) : rawValue;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleClearProjectContext = () => {
    setForm((prev) => ({ ...prev, subject: '', message: '' }));
    navigate('/kontak');
  };

  const dispatchDirectDelivery = async (safePayload) => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY;

      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: safePayload.name,
            email: safePayload.email,
            subject: safePayload.subject,
            message: safePayload.message,
            from_name: 'Portofolio Mohammad Ammar',
          }),
          signal: controller.signal,
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data?.success) {
          return { status: 'sent', note: '' };
        }
        return {
          status: 'fallback',
          note: data?.message || 'Layanan Web3Forms belum merespons.',
        };
      }

      // FormSubmit works best with FormData (avoids strict JSON CORS preflight)
      const isLocalHost =
        typeof window !== 'undefined' &&
        ['localhost', '127.0.0.1', ''].includes(window.location.hostname);

      const formData = new FormData();
      formData.append('name', safePayload.name);
      formData.append('email', safePayload.email);
      formData.append('_subject', `[Portofolio] ${safePayload.subject}`);
      formData.append('message', safePayload.message);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('_honey', '');

      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.links.email}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      const serverMsg = String(data?.message || '');

      if (res.ok && (data?.success === 'true' || data?.success === true)) {
        return { status: 'sent', note: '' };
      }

      if (/activat/i.test(serverMsg)) {
        return {
          status: 'activation',
          note: `FormSubmit mengirim email aktivasi 1 kali ke ${PROFILE.links.email}. Buka inbox Gmail lalu klik "Activate Form" agar pesan selanjutnya masuk otomatis.`,
        };
      }

      if (isLocalHost) {
        return {
          status: 'fallback',
          note: 'FormSubmit memblokir pengiriman dari localhost. Coba langsung di domain Vercel kamu, atau pasang VITE_WEB3FORMS_KEY (gratis di web3forms.com) agar bisa kirim langsung dari localhost maupun Vercel.',
        };
      }

      return {
        status: 'fallback',
        note: serverMsg || 'Pengiriman otomatis sedang tidak tersedia, silakan gunakan tombol kirim manual di bawah.',
      };
    } catch {
      return {
        status: 'fallback',
        note: 'Koneksi ke server email terputus atau diblokir browser/adblocker. Silakan gunakan tombol WhatsApp, Email, atau Salin Teks di bawah.',
      };
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    if (form.website.trim() !== '') {
      setForm(INITIAL_FORM);
      return;
    }

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const safePayload = {
      name: sanitizeSingleLine(form.name, FIELD_LIMITS.name.max),
      email: sanitizeSingleLine(form.email, FIELD_LIMITS.email.max),
      subject: sanitizeSingleLine(form.subject, FIELD_LIMITS.subject.max),
      message: sanitizeMessage(form.message, FIELD_LIMITS.message.max),
      projectName: requestedProject?.name || null,
    };

    setSending(true);
    setErrors({});

    const result = await dispatchDirectDelivery(safePayload);

    setSending(false);
    setLastPayload(safePayload);
    setSubmitted(true);
    setMessageCopyStatus('idle');
    setForm(INITIAL_FORM);
    setDeliveryStatus(result.status);
    setDeliveryNote(result.note);

    if (result.status === 'sent') {
      toast.success('Pesan terkirim langsung ke inbox Ammar', {
        description: `Balasan akan dikirim ke ${safePayload.email}.`,
      });
    } else if (result.status === 'activation') {
      toast.info('Perlu aktivasi 1 kali di Gmail', {
        description: `Cek inbox ${PROFILE.links.email} dan klik Activate Form.`,
      });
    } else {
      toast.info('Kirim otomatis belum aktif', {
        description: 'Pesan aman dan siap dikirim lewat WhatsApp, Email, atau Salin Teks.',
      });
    }
  };

  const handleRetryDirectSend = async () => {
    if (!lastPayload || sending) return;
    setSending(true);
    const result = await dispatchDirectDelivery(lastPayload);
    setSending(false);
    setDeliveryStatus(result.status);
    setDeliveryNote(result.note);
    if (result.status === 'sent') {
      toast.success('Pesan berhasil terkirim ke inbox Ammar');
    } else if (result.status === 'activation') {
      toast.info('Cek email aktivasi dari FormSubmit di Gmail kamu');
    } else {
      toast.error('Masih belum dapat mengirim otomatis', {
        description: 'Gunakan tombol WhatsApp, Email, atau Salin Teks di bawah.',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API tidak tersedia');
      }
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopyStatus('copied');
      toast.success('Alamat email disalin', {
        description: PROFILE.links.email,
      });
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('error');
      toast.error('Gagal menyalin otomatis', {
        description: `Salin manual: ${PROFILE.links.email}`,
      });
    }
  };

  const formattedMessageText = lastPayload
    ? `Subjek: ${lastPayload.subject}\nDari: ${lastPayload.name} (${lastPayload.email})\n\n${lastPayload.message}`
    : '';

  const handleCopyPreparedMessage = async () => {
    if (!formattedMessageText) return;
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API tidak tersedia');
      }
      await navigator.clipboard.writeText(formattedMessageText);
      setMessageCopyStatus('copied');
      toast.success('Teks pesan disalin', {
        description: 'Tempel langsung di Gmail, webmail, atau aplikasi pesan Anda.',
      });
      window.setTimeout(() => setMessageCopyStatus('idle'), 2500);
    } catch {
      setMessageCopyStatus('error');
      toast.error('Gagal menyalin pesan otomatis', {
        description: 'Silakan blok dan salin teks dari kotak pratinjau di atas.',
      });
    }
  };

  const handleEditPrepared = () => {
    if (lastPayload) {
      setForm({
        ...INITIAL_FORM,
        name: lastPayload.name,
        email: lastPayload.email,
        subject: lastPayload.subject,
        message: lastPayload.message,
      });
    }
    setSubmitted(false);
  };

  const mailtoDispatchHref = lastPayload
    ? `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(
        lastPayload.subject
      )}&body=${encodeURIComponent(
        `Dari: ${lastPayload.name} (${lastPayload.email})\n\n${lastPayload.message}`
      )}`
    : `mailto:${PROFILE.links.email}`;

  const whatsappDispatchHref = lastPayload
    ? `${PROFILE.links.whatsapp}?text=${encodeURIComponent(
        `Halo Ammar,\n\n*Subjek:* ${lastPayload.subject}\n*Nama:* ${lastPayload.name}\n*Email:* ${lastPayload.email}\n\n${lastPayload.message}`
      )}`
    : PROFILE.links.whatsapp;

  const inputBaseClass =
    'w-full min-h-[44px] px-3.5 sm:px-4 py-2.5 rounded-lg text-base sm:text-sm bg-[var(--surface-ground)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] border transition-colors duration-150 focus:border-[var(--accent-secondary)]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`${
        standalone
          ? 'pt-24 pb-16 sm:pt-28 sm:pb-20'
          : 'py-14 sm:py-16 lg:py-20'
      } bg-[var(--surface-ground)] transition-colors duration-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="font-mono text-xs text-[var(--accent-text)] font-medium">01</span>
            <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Kontak
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            {standalone ? (
              <h1
                id="contact-heading"
                className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-bold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.04]"
              >
                <MaskLine onMount>
                  Mari{' '}
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-normal text-[var(--accent-text)] tracking-normal"
                  >
                    Berdiskusi
                  </span>
                </MaskLine>
              </h1>
            ) : (
              <h2
                id="contact-heading"
                className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-bold text-[var(--ink-primary)] tracking-[-0.03em] leading-[1.08]"
              >
                Hubungi Saya
              </h2>
            )}
            <p className="text-[var(--ink-secondary)] text-sm sm:text-[0.95rem] max-w-lg leading-relaxed">
              Punya tawaran magang, ide proyek web, atau mau lihat demo aplikasi? Langsung hubungi saya lewat kanal di samping atau tulis pesan di sini.
            </p>
          </div>
        </div>

        <HairlineDraw onMount={standalone} />
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (5 cols): Availability Brief + Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-6 min-w-0">
            {/* High-Contrast Inverted Availability & Logistics Card */}
            <div className="rounded-2xl bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border border-[var(--border-invert)] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--ink-on-invert)]">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--accent-on-invert)] shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.availability}</span>
              </div>
              <dl className="mt-4 pt-4 border-t border-[var(--border-invert)] grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-[var(--ink-on-invert-muted)]">Domisili</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-on-invert)]">
                    Lamongan, Jatim
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-on-invert-muted)]">Zona Waktu</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink-on-invert)]">
                    WIB (UTC+7)
                  </dd>
                </div>
                <div className="col-span-2 pt-3 border-t border-[var(--border-invert)]">
                  <dt className="text-[var(--ink-on-invert-muted)]">Skema Kolaborasi</dt>
                  <dd className="mt-0.5 text-sm text-[var(--ink-on-invert-secondary)]">
                    Remote, Hybrid, atau On-site (area Lamongan & Jawa Timur)
                  </dd>
                </div>
              </dl>

              {/* Interactive 3D Dotted Globe Pinned to Lamongan, East Java */}
              <div data-cursor="Putar 3D">
                <Suspense
                  fallback={
                    <div
                      className="mt-4 pt-4 border-t border-[var(--border-invert)] h-[240px] rounded-xl bg-[var(--surface-invert-card)]/40"
                      aria-hidden="true"
                    />
                  }
                >
                  <LocationGlobe3D />
                </Suspense>
              </div>
            </div>

            {/* Direct Channels List */}
            <div>
              <div className="pb-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--ink-primary)]">
                  Saluran Langsung
                </span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {channels.length} kanal
                </span>
              </div>

              <GsapStaggerGroup
                as="ul"
                x={-14}
                y={0}
                stagger={0.06}
                className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]"
              >
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <li
                      key={channel.label}
                      className="flex items-center justify-between gap-2.5 py-2.5"
                    >
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3.5 min-w-0 flex-1 group min-h-[44px] py-1 rounded-lg active:opacity-80"
                      >
                        <Icon
                          className="w-4 h-4 text-[var(--ink-secondary)] group-hover:text-[var(--accent-text)] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-[var(--ink-muted)]">
                            {channel.label}
                          </p>
                          <p className="text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                            {channel.value}
                          </p>
                        </div>
                      </a>

                      {channel.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          data-cursor="Salin Email"
                          aria-label="Salin alamat email"
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150 shrink-0"
                        >
                          {copyStatus === 'copied' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[var(--status-success)]" aria-hidden="true" />
                              <span className="text-[var(--status-success)]">Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      )}
                    </li>
                  );
                })}
              </GsapStaggerGroup>

              {copyStatus === 'error' && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 flex items-start gap-2 text-xs text-[var(--status-error)]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Gagal menyalin otomatis. Silakan salin manual:{' '}
                    <span className="font-mono text-[var(--ink-primary)]">{PROFILE.links.email}</span>
                  </span>
                </p>
              )}
            </div>
          </Reveal>

          {/* Right Column (7 cols): Open Studio Contact Form (Hairline split, zero outer box) */}
          <Reveal delay={0.05} className="lg:col-span-7 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10 min-w-0">
            <div className="py-1">
              <div className="pb-5 mb-6 border-b border-[var(--border-subtle)] flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                  Kirim Pesan
                </h2>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  Kirim Langsung · WhatsApp · Email
                </span>
              </div>

              {submitted && lastPayload ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-5"
                >
                  <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-xl bg-[var(--surface-ground)] border border-[var(--accent-primary)]">
                    <CheckCircle2
                      className="w-5 h-5 text-[var(--status-success)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        {deliveryStatus === 'sent'
                          ? 'Pesan Terkirim Langsung'
                          : deliveryStatus === 'activation'
                            ? 'Konfirmasi Aktivasi Form 1 Kali'
                            : 'Pesan Siap Dikirim Manual'}
                      </h3>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {deliveryStatus === 'sent' ? (
                          <>
                            Terima kasih, <span className="text-[var(--ink-primary)] font-medium">{lastPayload.name}</span>.
                            Pesan kamu sudah masuk ke inbox <span className="font-mono text-[var(--ink-primary)]">{PROFILE.links.email}</span>. Jika butuh respons lebih cepat, kamu juga bisa lanjut lewat WhatsApp.
                          </>
                        ) : (
                          deliveryNote || (
                            <>
                              Terima kasih, <span className="text-[var(--ink-primary)] font-medium">{lastPayload.name}</span>.
                              Pengiriman otomatis sedang tidak tersedia, tapi pesanmu aman. Pilih kirim lewat Email, WhatsApp, atau salin teks di bawah.
                            </>
                          )
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] text-xs font-mono space-y-2 text-[var(--ink-secondary)] break-words">
                    <p>
                      <span className="text-[var(--ink-muted)]">DARI:</span> {lastPayload.name} &lt;{lastPayload.email}&gt;
                    </p>
                    <p>
                      <span className="text-[var(--ink-muted)]">SUBJEK:</span> {lastPayload.subject}
                    </p>
                    <p className="pt-2 border-t border-[var(--border-subtle)] whitespace-pre-line text-[var(--ink-primary)] leading-relaxed">
                      {lastPayload.message}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                    {(deliveryStatus === 'fallback' || deliveryStatus === 'activation') && (
                      <button
                        type="button"
                        disabled={sending}
                        onClick={handleRetryDirectSend}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 active:scale-[0.98] transition-all duration-150"
                      >
                        {sending ? (
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                        ) : (
                          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>{sending ? 'Mengirim...' : 'Coba Kirim Lagi'}</span>
                      </button>
                    )}
                    <a
                      href={mailtoDispatchHref}
                      className={`w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold active:scale-[0.98] transition-all duration-150 ${
                        deliveryStatus === 'sent'
                          ? 'bg-[var(--surface-band)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                          : 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] hover:opacity-90'
                      }`}
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Buka Aplikasi Email</span>
                    </a>
                    <a
                      href={whatsappDispatchHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border border-[var(--border-invert)] hover:opacity-90 active:scale-[0.98] transition-all duration-150"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Lanjut via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[var(--surface-band)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-all duration-150"
                    >
                      {messageCopyStatus === 'copied' ? (
                        <>
                          <Check className="w-4 h-4 text-[var(--status-success)] shrink-0" aria-hidden="true" />
                          <span className="text-[var(--status-success)] font-semibold">Teks Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Salin Teks</span>
                        </>
                      )}
                    </button>
                  </div>

                  {messageCopyStatus === 'error' && (
                    <p className="flex items-start gap-2 text-xs text-[var(--status-error)]">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Gagal menyalin otomatis. Silakan salin teks dari kotak pratinjau di atas.</span>
                    </p>
                  )}

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleEditPrepared}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] hover:underline"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ubah Pesan Ini</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setLastPayload(null);
                      }}
                      className="min-h-[44px] inline-flex items-center text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline"
                    >
                      Tulis Pesan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Contextual Demo Request Banner when arriving from a Project Case Study */}
                  {requestedProject && (
                    <div className="p-3.5 rounded-xl bg-[var(--surface-band)] border border-[var(--accent-primary)] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="hidden min-[400px]:block w-16 shrink-0 rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-ground)] aspect-[1024/486]">
                          <img
                            src={requestedProject.screenshot}
                            alt={`Pratinjau ${requestedProject.name}`}
                            width={requestedProject.imageWidth}
                            height={requestedProject.imageHeight}
                            decoding="async"
                            className="w-full h-full object-cover block"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                            Permintaan Demo Proyek
                          </p>
                          <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                            {requestedProject.name}
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] truncate">
                            {requestedProject.type}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleClearProjectContext}
                        aria-label="Hapus konteks permintaan demo proyek"
                        title="Hapus konteks proyek"
                        className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150 shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange('website')}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[var(--ink-secondary)] mb-2"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={FIELD_LIMITS.name.max}
                        value={form.name}
                        onChange={handleChange('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Nama Anda"
                        className={`${inputBaseClass} ${
                          errors.name ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--status-error)]"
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
                        className="block text-sm font-medium text-[var(--ink-secondary)] mb-2"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={FIELD_LIMITS.email.max}
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="nama@perusahaan.com"
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--status-error)]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject with Clean Inline Quick-Pick Strip Underneath */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[var(--ink-secondary)] mb-2"
                    >
                      Subjek
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={FIELD_LIMITS.subject.max}
                      value={form.subject}
                      onChange={handleChange('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Contoh: Kesempatan Magang Web Developer"
                      className={`${inputBaseClass} ${
                        errors.subject ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)]'
                      }`}
                    />
                    <div
                      role="group"
                      aria-label="Isi subjek cepat"
                      className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs"
                    >
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        Isi cepat:
                      </span>
                      {TOPIC_PRESETS.map((topic) => {
                        const isSelected = form.subject.trim() === topic.value;
                        return (
                          <button
                            key={topic.label}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => {
                              setForm((prev) => ({ ...prev, subject: topic.value }));
                              if (errors.subject) {
                                setErrors((prev) => {
                                  const copy = { ...prev };
                                  delete copy.subject;
                                  return copy;
                                });
                              }
                            }}
                            className={`min-h-[44px] py-1 font-medium underline-offset-4 transition-colors duration-150 ${
                              isSelected
                                ? 'text-[var(--accent-text)] underline'
                                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline'
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--status-error)]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[var(--ink-secondary)]"
                      >
                        Pesan
                      </label>
                      <span
                        className={`font-mono text-xs ${
                          form.message.length >= FIELD_LIMITS.message.max
                            ? 'text-[var(--accent-text)]'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {form.message.length} / {FIELD_LIMITS.message.max}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={FIELD_LIMITS.message.max}
                      value={form.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tuliskan detail proyek, tim, atau kesempatan magang yang ingin Anda diskusikan..."
                      className={`w-full px-3.5 sm:px-4 py-2.5 rounded-lg text-base sm:text-sm bg-[var(--surface-ground)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] border transition-colors duration-150 resize-y focus:border-[var(--accent-secondary)] ${
                        errors.message ? 'border-[var(--status-error)]' : 'border-[var(--border-subtle)]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--status-error)]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4">
                    <p className="text-xs text-[var(--ink-muted)] max-w-sm leading-relaxed">
                      Pesan dikirim langsung ke email saya, dengan opsi cadangan WhatsApp dan salin teks.
                    </p>
                    <MagneticAction className="w-full sm:w-auto shrink-0">
                      <button
                        type="submit"
                        disabled={sending}
                        aria-busy={sending}
                        data-cursor={sending ? 'Mengirim...' : 'Kirim Pesan ↗'}
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-65 active:scale-[0.98] transition-all duration-150"
                      >
                        {sending ? (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{sending ? 'Mengirim Pesan...' : 'Kirim Pesan'}</span>
                      </button>
                    </MagneticAction>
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
