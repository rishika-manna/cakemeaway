import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { buildStyleEnquiryUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import {
  ButtercreamWave,
  FloatingCherryMotif,
  SugarStarMotif,
} from './AmbientConfectionery';

gsap.registerPlugin(ScrollTrigger);

interface BentoMood {
  id: string;
  label: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  alt: string;
}

const BENTO_MOODS: BentoMood[] = [
  {
    id: 'ribbons',
    label: 'Playful Colour & Ribbon Ties',
    subtitle: 'Satin bows, whipped piping & festive sparkle',
    description:
      'Delicate clamshell bento boxes finished with satin ribbon ties, piped buttercream swags, and joyful party lettering.',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__2__ebbf034e.png',
    alt: 'Pink bento cake nestled in a clamshell box with magenta satin ribbon bows and Happy Birthday lettering',
  },
  {
    id: 'hearts',
    label: 'Heart-Shaped Cakes',
    subtitle: 'Vintage Lambeth borders & pearl garlands',
    description:
      'Romantic heart silhouettes framed with scalloped cherry-pink shell borders, edible pearls, and cursive wishes.',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__3__99814256.png',
    alt: 'Blush pink heart-shaped cake decorated with vintage Lambeth piping and pearl garlands',
  },
  {
    id: 'minimalist',
    label: 'Minimalist & Personal Messages',
    subtitle: 'Clean buttercream canvases & hand-piped notes',
    description:
      'Subtle ivory buttercream adorned with tiny sculpted motifs, gold linework, and a heartfelt personalised note.',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__6__762ea97f.png',
    alt: 'Minimalist ivory buttercream cake with sculpted red hearts, gold heartbeat line, and custom name ribbon',
  },
  {
    id: 'celebration-style',
    label: 'Celebration-Inspired Designs',
    subtitle: 'Petite versions of grand floral & coastal dreams',
    description:
      'Want a themed design scaled for an intimate gathering? Share your moodboard and we will craft a custom pre-order fit for your moment.',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc_c46881c5.png',
    alt: 'Coastal wave buttercream cake decorated with pastel pink shells, starfish, and edible pearls',
  },
];

const CUSTOM_STEPS = [
  {
    step: '01',
    title: 'DREAM IT',
    copy: 'Think of your theme, design, occasion and inspiration — from Pinterest boards to colour palettes.',
    accent: '#FBE0E5',
  },
  {
    step: '02',
    title: 'SHARE IT',
    copy: 'Send your visual references, date and celebration details directly to us over WhatsApp.',
    accent: '#F6DE9C',
  },
  {
    step: '03',
    title: 'PLAN IT',
    copy: 'Discuss your cake design, size, flavours, slot availability and pricing personally with the bakery.',
    accent: '#C8D8B0',
  },
  {
    step: '04',
    title: 'CAKE IT AWAY',
    copy: 'Your 100% vegetarian, egg-free customised creation comes to life for your celebration!',
    accent: '#F6B5C5',
  },
];

export function BentoAndCustomProcess() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeMoodIndex, setActiveMoodIndex] = useState(0);
  const activeMood = BENTO_MOODS[activeMoodIndex];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* SECTION 05 — THE BENTO CAKE EXPERIENCE */}
      <section
        id="bento-cakes"
        className="relative overflow-hidden bg-[#FBE0E5] pt-16 pb-24 sm:pt-24 sm:pb-32"
      >
        <SugarStarMotif
          color="#FFF8EE"
          className="pointer-events-none absolute top-14 right-[10%] h-9 w-9 animate-spin-slow"
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy & Mood Selector */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
                THE BENTO CAKE EXPERIENCE
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.04] font-semibold text-[#3D2822] sm:text-5xl lg:text-6xl">
                SMALL CAKE.
                <span className="block italic font-normal text-[#C83D52]">
                  BIG MAIN CHARACTER ENERGY.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D2822]/90 sm:text-lg">
                All the sweetness of a celebration, wrapped up in the cutest little cake.
              </p>

              {/* Interactive Mood Tabs */}
              <div className="mt-8 space-y-2.5" role="tablist" aria-label="Explore bento aesthetics">
                {BENTO_MOODS.map((mood, idx) => {
                  const isSelected = idx === activeMoodIndex;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveMoodIndex(idx)}
                      className={`w-full rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-[#C83D52] bg-[#FFF8EE] shadow-sm'
                          : 'border-[#60453D]/15 bg-[#FFF8EE]/55 hover:bg-[#FFF8EE]/90'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-serif text-lg font-semibold text-[#3D2822]">
                          {mood.label}
                        </span>
                        <span
                          className={`text-xs font-semibold tracking-[0.12em] ${
                            isSelected ? 'text-[#C83D52]' : 'text-[#60453D]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      {isSelected && (
                        <p className="mt-2 text-sm leading-relaxed text-[#60453D]">
                          {mood.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-[#60453D]">
                Images showcase bespoke design inspiration — each cake is customised fresh on
                pre-order.
              </p>
            </div>

            {/* Right Interactive Bento Showcase Frame */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[2.25rem] bg-[#FFF8EE] p-4 shadow-xl sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMood.id}
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="overflow-hidden rounded-[1.5rem]">
                      <img
                        src={activeMood.imageUrl}
                        alt={activeMood.alt}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/4.3] w-full object-cover"
                      />
                    </div>
                    <div className="mt-5 flex flex-col justify-between gap-4 px-2 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#3D2822]">
                          {activeMood.label}
                        </h3>
                        <p className="text-sm text-[#60453D]">{activeMood.subtitle}</p>
                      </div>
                      <a
                        href={buildStyleEnquiryUrl(activeMood.label, 'Bento Cake Inspiration')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#C83D52] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#FFF8EE] whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#b03245]"
                      >
                        <span>REQUEST THIS VIBE</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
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

      {/* SECTION 06 — CUSTOM CAKE EXPERIENCE */}
      <section
        id="custom-orders"
        className="relative overflow-hidden bg-[#FFF8EE] pt-16 pb-24 sm:pt-24 sm:pb-32"
      >
        <FloatingCherryMotif className="pointer-events-none absolute top-16 left-[5%] hidden h-12 w-12 animate-float-reverse lg:block" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
              CUSTOM ORDER PROCESS
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.04] font-semibold text-[#3D2822] sm:text-5xl lg:text-6xl">
              YOU DREAM IT.{' '}
              <span className="italic font-normal text-[#C83D52]">WE CAKE IT.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#60453D] sm:text-lg">
              Have a Pinterest reference? A colour palette? A completely random idea you&apos;ve
              been dreaming about? Send it our way. Let&apos;s turn that imagination into something
              delicious.
            </p>
          </div>

          {/* 4-Step Storytelling Process */}
          <div className="process-grid mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOM_STEPS.map((item) => (
              <div
                key={item.step}
                className="process-card flex flex-col justify-between rounded-[1.75rem] border border-[#60453D]/12 bg-[#FFF8EE] p-7 shadow-xs transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full font-serif text-base font-semibold text-[#3D2822] tabular-nums"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.step}
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-[#3D2822]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#60453D]">{item.copy}</p>
                </div>

                <div className="mt-8 h-[1px] w-full bg-[#60453D]/12" />
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
            <a
              href={buildWhatsAppUrl(
                "Hi Cake Me Away! I have a cake dream & reference photo I'd love to share with you for a 100% veg pre-order.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C83D52] px-8 py-4 text-sm font-semibold tracking-[0.06em] text-[#FFF8EE] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b03245] hover:shadow-lg"
            >
              <span>LET&apos;S MAKE YOUR CAKE</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#60453D]">
              Opens WhatsApp (+91 7992218591) with a pre-filled custom cake enquiry
            </p>
          </div>
        </div>

        <ButtercreamWave
          fill="#F7EFE4"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>
    </div>
  );
}
