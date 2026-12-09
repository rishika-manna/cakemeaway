import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CakeCanvas3D, type CakeSculptVariant } from './CakeCanvas3D';
import {
  ButtercreamWave,
  FloatingCherryMotif,
  SatinRibbonSweep,
  SugarStarMotif,
} from './AmbientConfectionery';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const SCULPT_VARIANTS: Array<{ id: CakeSculptVariant; label: string }> = [
  { id: 'signature', label: 'Signature Tier' },
  { id: 'heart', label: 'Heart Lambeth' },
  { id: 'bento', label: 'Ribbon Bento' },
];

export function HeroSection({ introDone }: { introDone: boolean }) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [sculptVariant, setSculptVariant] = useState<CakeSculptVariant>('signature');

  useEffect(() => {
    if (!introDone || !heroRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [introDone]);

  const scrollToCollection = () => {
    document.querySelector('#our-cakes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-[#FFF8EE] pt-6 pb-20 sm:pt-10 lg:pt-8 lg:pb-24"
    >
      {/* Subtle atmospheric blush glow & ribbon sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#FBE0E5]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[-8%] h-[360px] w-[360px] rounded-full bg-[#F6DE9C]/40 blur-3xl"
      />
      <SatinRibbonSweep className="pointer-events-none absolute top-14 right-0 hidden w-[540px] opacity-60 animate-ribbon-glide lg:block" />

      {/* Ambient floating confectionery accents */}
      <FloatingCherryMotif className="pointer-events-none absolute top-14 right-[8%] hidden h-14 w-14 animate-float-slow lg:block" />
      <SugarStarMotif
        color="#F6DE9C"
        className="pointer-events-none absolute bottom-32 left-[7%] hidden h-7 w-7 animate-float-reverse md:block"
      />
      <SugarStarMotif
        color="#F6B5C5"
        className="pointer-events-none absolute top-40 left-[44%] hidden h-5 w-5 animate-spin-slow lg:block"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Left Copy Column */}
        <div className="lg:col-span-6 lg:pr-4">
          <p className="hero-stagger mb-4 text-xs font-semibold tracking-[0.18em] text-[#60453D]">
            100% VEGETARIAN CAKES · PRE-ORDERS OPEN
          </p>

          <h1 className="hero-stagger font-serif text-5xl leading-[0.95] font-semibold tracking-tight text-[#3D2822] sm:text-7xl lg:text-[5.25rem]">
            CAKE ME
            <span className="block italic text-[#C83D52]">AWAY.</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl font-serif text-2xl leading-snug text-[#3D2822] sm:text-3xl">
            Little cakes. Big feelings.{' '}
            <span className="italic text-[#60453D]">Made entirely of imagination.</span>
          </p>

          <p className="hero-stagger mt-3 max-w-lg text-base leading-relaxed text-[#60453D]">
            Turn your imagination into your cakes. Customised celebration cakes and
            adorable bento creations — crafted 100% egg-free to order.
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C83D52] px-6 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#FFF8EE] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b03245] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83D52] sm:px-7"
            >
              <span>LET&apos;S CREATE YOUR CAKE</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToCollection}
              className="inline-flex items-center gap-2 rounded-full border border-[#60453D]/30 bg-[#FFF8EE] px-6 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#3D2822] transition-colors duration-200 hover:border-[#C83D52] hover:bg-[#FBE0E5]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83D52]"
            >
              <span>EXPLORE OUR CREATIONS</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#60453D]/15 pt-4 text-xs font-medium tracking-[0.08em] text-[#60453D]">
            <span className="whitespace-nowrap">100% VEG · EGG-FREE 🥚❌</span>
            <span className="whitespace-nowrap">BESPOKE CLOUD BAKERY</span>
            <span className="whitespace-nowrap">WHATSAPP 7992218591</span>
          </div>
        </div>

        {/* Centerpiece 3D Sculptural Cake Viewport */}
        <div className="hero-stagger relative flex flex-col items-center lg:col-span-6">
          <div className="relative h-[380px] w-full max-w-[540px] sm:h-[460px] lg:h-[520px]">
            <CakeCanvas3D variant={sculptVariant} interactive />
          </div>

          {/* Non-occluding 3D silhouette switcher */}
          <div
            role="group"
            aria-label="Preview 3D cake sculpture style"
            className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#60453D]/15 bg-[#FFF8EE] p-1 shadow-xs"
          >
            {SCULPT_VARIANTS.map((item) => {
              const active = sculptVariant === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSculptVariant(item.id)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#3D2822] text-[#FFF8EE]'
                      : 'text-[#60453D] hover:bg-[#FBE0E5]/60 hover:text-[#3D2822]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-[#60453D]">
            Move your cursor across the cake · Switch styles above
          </p>
        </div>
      </div>

      {/* Organic buttercream wave transition into Brand Story */}
      <ButtercreamWave
        fill="#FBE0E5"
        className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
      />
    </section>
  );
}
