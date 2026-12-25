import { useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/cantinaData';
import {
  buildReservationMailtoUrl,
  formatReservationSummary,
  validateReservationEnquiry,
  type ReservationEnquiryInput,
  type ReservationErrors,
} from '../utils/cantina';

const TIME_SLOTS = [
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
];

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '10', '12'];

const INITIAL_FORM: ReservationEnquiryInput = {
  name: '',
  email: '',
  date: '',
  time: '7:00 PM',
  guests: '2',
  message: '',
};

export function ReservationsSection() {
  const [form, setForm] = useState<ReservationEnquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<ReservationEnquiryInput | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleFieldChange = (field: keyof ReservationEnquiryInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateReservationEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setPreparedEnquiry({ ...form });
  };

  const handleCopySummary = async () => {
    if (!preparedEnquiry) {
      return;
    }
    try {
      await navigator.clipboard.writeText(formatReservationSummary(preparedEnquiry));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="reservations"
      className="bg-[#F2ECE1] py-20 lg:py-28 border-b border-[#1E1D1B]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B84A2E] mb-3">
              Contact &amp; Reservations
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.14] font-semibold text-[#183026] text-balance mb-5">
              Plan Your Table or Send an Enquiry
            </h2>
            <p className="text-base leading-relaxed text-[#5E5952] mb-8">
              Because this is a proposed website concept without a live reservation server,
              submitting the enquiry form prepares a formatted email draft or copyable message for
              you to send directly.
            </p>

            <div className="space-y-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex items-center justify-between w-full min-h-[52px] px-5 py-3.5 bg-[#183026] hover:bg-[#10221B] text-[#FAF7F2] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A2E]"
              >
                <span className="inline-flex items-center gap-3 text-sm font-semibold">
                  <Phone className="w-4 h-4 text-[#E8A592]" aria-hidden="true" />
                  <span>Call Restaurant</span>
                </span>
                <span className="text-sm tabular-nums text-[#FAF7F2]/90">
                  {RESTAURANT_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={RESTAURANT_INFO.emailHref}
                className="flex items-center justify-between gap-4 w-full min-h-[52px] px-5 py-3.5 bg-[#FAF7F2] hover:bg-white border border-[#1E1D1B]/16 text-[#1E1D1B] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A2E]"
              >
                <span className="inline-flex items-center gap-3 text-sm font-semibold shrink-0">
                  <Mail className="w-4 h-4 text-[#B84A2E]" aria-hidden="true" />
                  <span>Email Direct</span>
                </span>
                <span className="text-xs sm:text-sm text-[#5E5952] truncate">
                  {RESTAURANT_INFO.email}
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#1E1D1B]/12 rounded-sm p-6 sm:p-8 lg:p-10">
            {preparedEnquiry ? (
              <div aria-live="polite" className="space-y-6">
                <div className="border-b border-[#1E1D1B]/12 pb-5">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#183026] mb-1">
                    Enquiry Ready to Send
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1E1D1B]">
                    Your Reservation Request Draft
                  </h3>
                  <p className="text-sm text-[#5E5952] mt-2 leading-relaxed">
                    No reservation has been transmitted automatically—this concept site has no live
                    booking backend. Choose how you would like to deliver your request below.
                  </p>
                </div>

                <pre className="bg-[#F2ECE1] border border-[#1E1D1B]/12 rounded-sm p-4 text-xs sm:text-sm text-[#1E1D1B] whitespace-pre-wrap font-sans leading-relaxed">
                  {formatReservationSummary(preparedEnquiry)}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildReservationMailtoUrl(preparedEnquiry, RESTAURANT_INFO.email)}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#B84A2E] hover:bg-[#9B3B22] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#183026] bg-white border border-[#183026]/25 hover:border-[#183026] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-4 h-4 text-[#183026]" aria-hidden="true" />
                        <span>Copied Details</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Enquiry</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedEnquiry(null)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-xs font-medium text-[#5E5952] hover:text-[#1E1D1B] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#1E1D1B] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'res-name-error' : undefined}
                      placeholder="Elena Morales"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#1E1D1B]/20 rounded-sm text-[#1E1D1B] placeholder:text-[#5E5952]/60 focus:outline-none focus:border-[#183026]"
                    />
                    {errors.name && (
                      <p
                        id="res-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C1A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#1E1D1B] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'res-email-error' : undefined}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#1E1D1B]/20 rounded-sm text-[#1E1D1B] placeholder:text-[#5E5952]/60 focus:outline-none focus:border-[#183026]"
                    />
                    {errors.email && (
                      <p
                        id="res-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C1A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#1E1D1B] mb-1.5"
                    >
                      Date
                    </label>
                    <input
                      id="res-date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={(e) => handleFieldChange('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'res-date-error' : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#1E1D1B]/20 rounded-sm text-[#1E1D1B] focus:outline-none focus:border-[#183026]"
                    />
                    {errors.date && (
                      <p
                        id="res-date-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C1A]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#1E1D1B] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="res-time"
                      name="time"
                      value={form.time}
                      onChange={(e) => handleFieldChange('time', e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#1E1D1B]/20 rounded-sm text-[#1E1D1B] focus:outline-none focus:border-[#183026]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#1E1D1B] mb-1.5"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      value={form.guests}
                      onChange={(e) => handleFieldChange('guests', e.target.value)}
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#1E1D1B]/20 rounded-sm text-[#1E1D1B] focus:outline-none focus:border-[#183026]"
                    >
                      {GUEST_OPTIONS.map((count) => (
                        <option key={count} value={count}>
                          {count} {count === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-message"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#1E1D1B] mb-1.5"
                  >
                    Message or Dietary Notes (Optional)
                  </label>
                  <textarea
                    id="res-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Celebration details, seating preference, or allergy notes..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#1E1D1B]/20 rounded-sm text-[#1E1D1B] placeholder:text-[#5E5952]/60 focus:outline-none focus:border-[#183026]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5E5952] max-w-sm leading-relaxed">
                    Demo Enquiry Form: Prepares a formatted email draft or copyable request—does not
                    submit to an automated server.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#B84A2E] hover:bg-[#9B3B22] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183026]"
                  >
                    Prepare Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
