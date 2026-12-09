import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import {
  BAKERY_CONFIG,
  CAKE_GALLERY_ITEMS,
  type CakeGalleryItem,
} from '../config/bakeryConfig';
import { buildStyleEnquiryUrl } from '../utils/whatsapp';
import { ButtercreamWave, SugarStarMotif } from './AmbientConfectionery';

gsap.registerPlugin(ScrollTrigger);

type FilterKey = 'all' | 'customised' | 'bento' | 'celebration';

const FILTER_OPTIONS: Array<{ id: FilterKey; label: string }> = [
  { id: 'all', label: 'All Creations' },
  { id: 'customised', label: 'Customised' },
  { id: 'bento', label: 'Bento Cakes' },
  { id: 'celebration', label: 'Celebration' },
];

const BRAND_VALUES = [
  {
    index: '01',
    title: '100% Vegetarian Cakes',
    badgeText: 'EGG-FREE BAKING · 🥚❌',
    copy: 'Every sponge, buttercream swirl, and ganache drip is baked completely egg-free — bringing joyful celebration cakes to everyone at the table without compromise.',
    tint: '#FBE0E5',
  },
  {
    index: '02',
    title: 'Customised Creations',
    badgeText: 'YOUR IMAGINATION FIRST',
    copy: 'No conveyor-belt catalogue. Every cake begins as a blank canvas shaped around your theme, colour palette, little inside jokes, and inspiration references.',
    tint: '#F6DE9C',
  },
  {
    index: '03',
    title: 'Pre-Order Experience',
    badgeText: 'MADE TO ORDER ONLY',
    copy: 'As a dedicated cloud bakery, every order is freshly prepared in advance — accepted strictly on pre-order, subject to slot availability and direct confirmation.',
    tint: '#C8D8B0',
  },
  {
    index: '04',
    title: 'Personal Touch',
    badgeText: 'CRAFTED WITH CARE',
    copy: 'From hand-piped script messages to satin ribbon ties and pearl garlands, we obsess over the tiny details that make celebrations feel unforgettable.',
    tint: '#F6B5C5',
  },
];

export function GalleryAndValues() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedCake, setSelectedCake] = useState<CakeGalleryItem | null>(null);

  const visibleItems =
    filter === 'all'
      ? CAKE_GALLERY_ITEMS
      : CAKE_GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.marquee-parallax-track', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.gallery-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.from('.value-editorial-item', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.values-section',
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCake(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div ref={containerRef}>
      {/* SECTION 07 — A GALLERY OF SWEETNESS */}
      <section className="gallery-section relative overflow-hidden bg-[#F7EFE4] pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
                A GALLERY OF SWEETNESS
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-[1.04] font-semibold text-[#3D2822] sm:text-5xl lg:text-6xl">
                CAUTION:{' '}
                <span className="italic font-normal text-[#C83D52]">EXTREME CAKE ENVY.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#60453D] sm:text-base">
                Owner-supplied bespoke creations showcasing buttercream textures, satin bento
                ribbons, and custom celebration styling. Tap any creation to inspect details or
                enquire about a similar aesthetic.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter cake gallery"
              className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#60453D]/15 bg-[#FFF8EE] p-1.5"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(opt.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#C83D52] text-[#FFF8EE]'
                        : 'text-[#60453D] hover:bg-[#FBE0E5]/55 hover:text-[#3D2822]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scroll-linked kinetic ribbon strip */}
          <div className="mt-10 overflow-hidden border-y border-[#60453D]/12 py-3">
            <div className="marquee-parallax-track flex w-max items-center gap-8 text-xs font-semibold tracking-[0.2em] text-[#60453D] whitespace-nowrap">
              <span>100% VEGETARIAN</span>
              <span aria-hidden="true">·</span>
              <span>EGG-FREE BUTTERCREAM</span>
              <span aria-hidden="true">·</span>
              <span>BENTO CAKES</span>
              <span aria-hidden="true">·</span>
              <span>VINTAGE LAMBETH PIPING</span>
              <span aria-hidden="true">·</span>
              <span>BESPOKE PRE-ORDERS</span>
              <span aria-hidden="true">·</span>
              <span>TURN YOUR IMAGINATION INTO YOUR CAKES</span>
              <span aria-hidden="true">·</span>
              <span>100% VEGETARIAN</span>
              <span aria-hidden="true">·</span>
              <span>EGG-FREE BUTTERCREAM</span>
            </div>
          </div>

          {/* Asymmetrical Editorial Masonry Grid */}
          <motion.div
            layout
            className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
          >
            {visibleItems.map((cake, idx) => (
              <motion.article
                key={cake.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="break-inside-avoid overflow-hidden rounded-[2rem] bg-[#FFF8EE] p-3.5 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCake(cake)}
                  aria-label={`Inspect ${cake.title} cake inspiration`}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-[#C83D52]"
                >
                  <div className="relative overflow-hidden rounded-[1.4rem] bg-[#FBE0E5]/35">
                    <img
                      src={cake.imageUrl}
                      alt={cake.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`${cake.aspectClass} w-full object-cover transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3D2822]/75 via-[#3D2822]/25 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#FFF8EE]">
                        VIEW INSPIRATION DETAILS
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="px-2 pt-4 pb-2">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#C83D52]">
                      {cake.categoryLabel.toUpperCase()}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#3D2822]">
                      {cake.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#60453D]">
                      {cake.aestheticNote}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </motion.div>

          {/* Instagram Mirror CTA */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-[2rem] border border-[#60453D]/15 bg-[#FFF8EE] px-7 py-6 sm:flex-row">
            <div>
              <p className="font-serif text-xl font-semibold text-[#3D2822]">
                Craving even more sweet moodboard ideas?
              </p>
              <p className="mt-1 text-sm text-[#60453D]">
                Follow{' '}
                <span className="font-semibold text-[#C83D52]">
                  {BAKERY_CONFIG.contact.instagramHandle}
                </span>{' '}
                on Instagram or DM us your favourite references directly.
              </p>
            </div>
            <a
              href={BAKERY_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#60453D]/25 bg-[#FBE0E5]/55 px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#3D2822] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C83D52] hover:text-[#FFF8EE]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>VISIT @CAKEMEAWAYCBSA</span>
            </a>
          </div>
        </div>

        <ButtercreamWave
          fill="#FFF8EE"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>

      {/* SECTION 08 — WHY CAKE ME AWAY? */}
      <section className="values-section relative overflow-hidden bg-[#FFF8EE] pt-16 pb-24 sm:pt-24 sm:pb-32">
        <SugarStarMotif
          color="#F6B5C5"
          className="pointer-events-none absolute top-14 right-[9%] h-8 w-8 animate-float-slow"
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
                WHY CAKE ME AWAY?
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.04] font-semibold text-[#3D2822] sm:text-5xl">
                MADE WITH LOVE.{' '}
                <span className="block italic font-normal text-[#C83D52]">
                  DESIGNED WITH IMAGINATION.
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#60453D]">
                We operate exclusively as an intimate customised cloud bakery — no walk-in
                display cases, no mass-produced sponges, just thoughtful pre-orders crafted around
                your story.
              </p>
              <div className="mt-8 rounded-[1.75rem] bg-[#FBE0E5]/65 p-6">
                <p className="font-serif text-2xl font-semibold text-[#3D2822]">
                  100% Veg Cakes 🥚❌
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#60453D]">
                  Proudly egg-free across every single customised cake, bento cake, and celebratory
                  creation.
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              {BRAND_VALUES.map((val) => (
                <div
                  key={val.index}
                  className="value-editorial-item flex flex-col justify-between gap-4 rounded-[2rem] border border-[#60453D]/12 bg-[#FFF8EE] p-7 transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-start sm:gap-8 sm:p-9"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-serif text-lg font-semibold text-[#3D2822] tabular-nums"
                    style={{ backgroundColor: val.tint }}
                  >
                    {val.index}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C83D52]">
                      {val.badgeText}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#3D2822]">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#60453D] sm:text-base">
                      {val.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ButtercreamWave
          fill="#FBE0E5"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>

      {/* Lightbox Modal for Inspected Cake Creation */}
      <AnimatePresence>
        {selectedCake && (
          <motion.div
            key="cake-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3D2822]/75 p-4 sm:p-6"
            onClick={() => setSelectedCake(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCake.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] bg-[#FFF8EE] p-4 shadow-2xl sm:p-6 md:grid-cols-12 md:gap-8"
            >
              <button
                type="button"
                onClick={() => setSelectedCake(null)}
                aria-label="Close cake inspiration details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#60453D]/20 bg-[#FFF8EE] text-[#3D2822] hover:bg-[#FBE0E5]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="overflow-hidden rounded-[1.5rem] bg-[#FBE0E5]/40 md:col-span-6">
                <img
                  src={selectedCake.imageUrl}
                  alt={selectedCake.alt}
                  referrerPolicy="no-referrer"
                  className="h-full max-h-[460px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between pt-5 md:col-span-6 md:py-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#C83D52]">
                    {selectedCake.categoryLabel.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#3D2822]">
                    {selectedCake.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium tracking-[0.08em] text-[#60453D]">
                    {selectedCake.occasionTag}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-[#60453D]">
                    {selectedCake.aestheticNote}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#60453D]/12 pt-4 text-xs font-medium text-[#3D2822]">
                    {selectedCake.highlights.map((h, i) => (
                      <span key={h}>
                        {h}
                        {i < selectedCake.highlights.length - 1 ? ' · ' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={buildStyleEnquiryUrl(selectedCake.title, selectedCake.categoryLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C83D52] px-6 py-3.5 text-sm font-semibold text-[#FFF8EE] transition-colors hover:bg-[#b03245]"
                  >
                    <span>ENQUIRE ABOUT THIS STYLE ON WHATSAPP</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <p className="text-center text-xs text-[#60453D]">
                    Pre-orders are subject to availability &amp; confirmed directly on WhatsApp.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
