import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';
import { BAKERY_CONFIG, FAQ_ITEMS } from '../config/bakeryConfig';
import {
  buildEnquiryWhatsAppUrl,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  validateEnquiryForm,
  type EnquiryFormInput,
  type EnquiryValidationErrors,
} from '../utils/whatsapp';
import { ButtercreamWave, FloatingCherryMotif } from './AmbientConfectionery';

const ORDERING_STEPS = [
  'Browse cake inspiration across our gallery and aesthetic styles.',
  'Decide what feeling, palette, or theme you want for your occasion.',
  'Send your reference photo or idea through WhatsApp (+91 7992218591).',
  'Discuss the design requirements, flavours, size, and pricing directly.',
  'Confirm your pre-order slot personally with Cake Me Away.',
];

const INITIAL_FORM: EnquiryFormInput = {
  name: '',
  contactNumber: '',
  occasion: '',
  cakeType: 'Customised Cake',
  approxSize: '',
  preferredDate: '',
  inspiration: '',
  additionalNotes: '',
};

export function OrderingEnquiryAndFaq() {
  const [form, setForm] = useState<EnquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleFieldChange = (field: keyof EnquiryFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedWhatsAppUrl) {
      setPreparedWhatsAppUrl(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedWhatsAppUrl(null);
      return;
    }

    const url = buildEnquiryWhatsAppUrl(form);
    const message = formatEnquiryMessage(form);
    setErrors({});
    setPreparedWhatsAppUrl(url);
    setPreparedMessage(message);
  };

  return (
    <div>
      {/* SECTION 09 — THE ORDERING EXPERIENCE & ENQUIRY BUILDER */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#FBE0E5] pt-16 pb-24 sm:pt-24 sm:pb-32"
      >
        <FloatingCherryMotif className="pointer-events-none absolute top-14 right-[7%] hidden h-12 w-12 animate-float-slow lg:block" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: 5-Step Ordering Flow + Direct WhatsApp */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
                PRE-ORDER ENQUIRY
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.06] font-semibold text-[#3D2822] sm:text-5xl">
                YOUR NEXT FAVOURITE CAKE IS JUST A{' '}
                <span className="italic font-normal text-[#C83D52]">MESSAGE AWAY.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#60453D] sm:text-base">
                {BAKERY_CONFIG.orderStatus} · {BAKERY_CONFIG.orderModel} · DM / WhatsApp{' '}
                <span className="font-semibold text-[#3D2822]">
                  {BAKERY_CONFIG.contact.whatsappDisplay}
                </span>
              </p>

              <ol className="mt-8 space-y-4">
                {ORDERING_STEPS.map((stepText, idx) => (
                  <li
                    key={stepText}
                    className="flex items-start gap-4 rounded-2xl bg-[#FFF8EE]/75 px-5 py-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C83D52] text-xs font-semibold text-[#FFF8EE] tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-[#3D2822]">{stepText}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C83D52] px-7 py-3.5 text-sm font-semibold text-[#FFF8EE] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#b03245]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>MESSAGE ON WHATSAPP NOW</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-3 text-xs text-[#60453D]">
                  {BAKERY_CONFIG.operatingLocation.confirmed
                    ? `Based in ${BAKERY_CONFIG.operatingLocation.confirmedCity} · Cloud bakery`
                    : BAKERY_CONFIG.operatingLocation.unconfirmedPublicLabel}
                </p>
              </div>
            </div>

            {/* Right Column: Validated Custom Cake Enquiry Builder */}
            <div className="lg:col-span-7">
              <div className="rounded-[2.25rem] border border-[#60453D]/12 bg-[#FFF8EE] p-6 shadow-xl sm:p-10">
                <div className="border-b border-[#60453D]/12 pb-5">
                  <h3 className="font-serif text-2xl font-semibold text-[#3D2822] sm:text-3xl">
                    Send Your Cake Dream via WhatsApp
                  </h3>
                  <p className="mt-1.5 text-sm text-[#60453D]">
                    Fill in your celebration details below to compose an instant WhatsApp enquiry.
                    Submitting prepares your message — orders are only confirmed after discussing
                    availability with the bakery.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                      >
                        YOUR NAME *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="e.g. Riya Sharma"
                        className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] placeholder:text-[#60453D]/50 focus:border-[#C83D52] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#C83D52]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                      >
                        CONTACT NUMBER *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={form.contactNumber}
                        onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                        aria-invalid={Boolean(errors.contactNumber)}
                        placeholder="e.g. 9876543210"
                        className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] placeholder:text-[#60453D]/50 focus:border-[#C83D52] focus:outline-none"
                      />
                      {errors.contactNumber && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#C83D52]">
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-occasion"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                      >
                        OCCASION *
                      </label>
                      <input
                        id="enquiry-occasion"
                        type="text"
                        value={form.occasion}
                        onChange={(e) => handleFieldChange('occasion', e.target.value)}
                        aria-invalid={Boolean(errors.occasion)}
                        placeholder="Birthday, Anniversary, Surprise..."
                        className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] placeholder:text-[#60453D]/50 focus:border-[#C83D52] focus:outline-none"
                      />
                      {errors.occasion && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#C83D52]">
                          {errors.occasion}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                      >
                        CAKE TYPE *
                      </label>
                      <select
                        id="enquiry-type"
                        value={form.cakeType}
                        onChange={(e) => handleFieldChange('cakeType', e.target.value)}
                        aria-invalid={Boolean(errors.cakeType)}
                        className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] focus:border-[#C83D52] focus:outline-none"
                      >
                        <option value="Customised Cake">Customised Cake</option>
                        <option value="Bento Cake">Bento Cake</option>
                        <option value="Celebration Cake">Celebration Cake</option>
                      </select>
                      {errors.cakeType && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#C83D52]">
                          {errors.cakeType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-size"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                      >
                        APPROXIMATE CAKE SIZE / GUEST COUNT
                      </label>
                      <input
                        id="enquiry-size"
                        type="text"
                        value={form.approxSize}
                        onChange={(e) => handleFieldChange('approxSize', e.target.value)}
                        placeholder="e.g. Intimate bento for 2, or 15 guests"
                        className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] placeholder:text-[#60453D]/50 focus:border-[#C83D52] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                      >
                        PREFERRED DATE *
                      </label>
                      <input
                        id="enquiry-date"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] focus:border-[#C83D52] focus:outline-none"
                      />
                      {errors.preferredDate && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#C83D52]">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-inspiration"
                      className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                    >
                      DESIGN INSPIRATION / PINTEREST REFERENCE
                    </label>
                    <input
                      id="enquiry-inspiration"
                      type="text"
                      value={form.inspiration}
                      onChange={(e) => handleFieldChange('inspiration', e.target.value)}
                      placeholder="Describe colours, theme, wording, or note that you'll attach a Pinterest pic on WhatsApp"
                      className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] placeholder:text-[#60453D]/50 focus:border-[#C83D52] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-semibold tracking-[0.08em] text-[#3D2822]"
                    >
                      ADDITIONAL REQUIREMENTS
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      value={form.additionalNotes}
                      onChange={(e) => handleFieldChange('additionalNotes', e.target.value)}
                      placeholder="Any flavour preferences you'd like to ask about, custom message text, or timing questions..."
                      className="mt-2 w-full rounded-xl border border-[#60453D]/20 bg-[#FFF8EE] px-4 py-3 text-sm text-[#3D2822] placeholder:text-[#60453D]/50 focus:border-[#C83D52] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#3D2822] px-7 py-3.5 text-sm font-semibold text-[#FFF8EE] transition-colors hover:bg-[#C83D52]"
                    >
                      <span>PREPARE WHATSAPP ENQUIRY</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#60453D]">
                      100% Egg-Free · Pre-Orders Subject to Availability
                    </span>
                  </div>
                </form>

                {/* Prepared WhatsApp Handoff Summary (Never claims order confirmation!) */}
                <AnimatePresence>
                  {preparedWhatsAppUrl && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      role="status"
                      data-testid="enquiry-prepared-panel"
                      className="mt-6 rounded-2xl border border-[#C8D8B0] bg-[#C8D8B0]/30 p-5"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#3D2822]"
                          aria-hidden="true"
                        />
                        <div className="w-full">
                          <h4 className="font-serif text-lg font-semibold text-[#3D2822]">
                            Your Cake Enquiry Is Ready to Send
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#3D2822]/85">
                            Please tap below to open WhatsApp and send this enquiry to Cake Me
                            Away. Note: your pre-order is not confirmed until we review availability
                            and design details together on WhatsApp.
                          </p>
                          <pre className="mt-3 max-h-40 overflow-y-auto rounded-xl bg-[#FFF8EE] p-3 font-sans text-xs whitespace-pre-wrap text-[#3D2822]">
                            {preparedMessage}
                          </pre>
                          <a
                            href={preparedWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#C83D52] px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[#FFF8EE] transition-colors hover:bg-[#b03245]"
                          >
                            <span>SEND ENQUIRY ON WHATSAPP (+91 7992218591)</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <ButtercreamWave
          fill="#FFF8EE"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>

      {/* SECTION 10 — FAQ ACCORDION */}
      <section className="relative bg-[#FFF8EE] pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
              QUESTIONS &amp; DETAILS
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#3D2822] sm:text-5xl">
              Sweet Clarity,{' '}
              <span className="italic font-normal text-[#C83D52]">Answered.</span>
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#60453D]/15 border-y border-[#60453D]/15">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#C83D52]"
                  >
                    <span className="font-serif text-xl font-medium text-[#3D2822] sm:text-2xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C83D52] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[#60453D] sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <ButtercreamWave
          fill="#3D2822"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>
    </div>
  );
}
