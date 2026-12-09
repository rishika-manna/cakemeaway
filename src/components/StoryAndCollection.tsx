import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTION_CATEGORIES } from '../config/bakeryConfig';
import { buildStyleEnquiryUrl } from '../utils/whatsapp';
import {
  ButtercreamWave,
  FloatingCherryMotif,
  SugarStarMotif,
} from './AmbientConfectionery';

gsap.registerPlugin(ScrollTrigger);

export function StoryAndCollection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-section',
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.story-photo-mask', {
        clipPath: 'inset(14% 10% 14% 10% round 28px)',
        scale: 1.06,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-photo-mask',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.collection-spread').forEach((spread) => {
        gsap.from(spread, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: spread,
            start: 'top 80%',
            once: true,
          },
        });
      });

      gsap.to('.story-parallax-cherry', {
        y: -46,
        rotation: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.story-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* SECTION 03 — THE BRAND STORY */}
      <section
        id="about"
        className="story-section relative overflow-hidden bg-[#FBE0E5] pt-14 pb-24 sm:pt-20 sm:pb-32"
      >
        <FloatingCherryMotif className="story-parallax-cherry pointer-events-none absolute top-12 right-[6%] h-14 w-14 opacity-85" />
        <SugarStarMotif
          color="#FFF8EE"
          className="pointer-events-none absolute bottom-24 left-[8%] h-8 w-8 animate-float-slow"
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Editorial Photography */}
          <div className="relative lg:col-span-5">
            <div className="story-photo-mask overflow-hidden rounded-[2rem] bg-[#FFF8EE] p-3 shadow-xl">
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__6__762ea97f.png"
                  alt="Minimalist ivory buttercream cake with sculpted red hearts, gold heartbeat piping, and a pink ribbon plaque"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-3 pt-4 pb-2 text-xs font-medium tracking-[0.08em] text-[#60453D]">
                <span>BESPOKE BUTTERCREAM</span>
                <span aria-hidden="true">·</span>
                <span>100% EGG-FREE</span>
              </div>
            </div>
          </div>

          {/* Editorial Story Copy */}
          <div className="lg:col-span-7">
            <p className="story-reveal text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
              THE CAKE ME AWAY PHILOSOPHY
            </p>
            <h2 className="story-reveal mt-4 font-serif text-4xl leading-[1.06] font-semibold text-[#3D2822] sm:text-5xl lg:text-6xl">
              NOT JUST A CAKE.{' '}
              <span className="block italic font-normal text-[#C83D52]">
                A LITTLE PIECE OF YOU.
              </span>
            </h2>

            <div className="story-reveal mt-8 space-y-5 max-w-2xl text-base leading-relaxed text-[#3D2822]/90 sm:text-lg">
              <p>
                Every celebration has a feeling. Every feeling has a story. And every story
                deserves a cake of its own.
              </p>
              <p>
                At Cake Me Away, we love turning your ideas, little references, favourite colours
                and wildest cake dreams into something you can actually hold, share and eat.
              </p>
              <p className="font-serif text-xl italic text-[#60453D] sm:text-2xl">
                Because the best cakes aren&apos;t just baked. They&apos;re imagined.
              </p>
            </div>
          </div>
        </div>

        <ButtercreamWave
          fill="#FFF8EE"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>

      {/* SECTION 04 — OUR CAKE COLLECTION */}
      <section
        id="our-cakes"
        className="relative overflow-hidden bg-[#FFF8EE] pt-16 pb-24 sm:pt-24 sm:pb-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#60453D]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
                OUR SIGNATURE OFFERINGS
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-[1.05] font-semibold text-[#3D2822] sm:text-5xl lg:text-6xl">
                A LITTLE SOMETHING TO{' '}
                <span className="italic font-normal text-[#C83D52]">FALL IN LOVE WITH.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#60453D]">
              Every creation is 100% vegetarian, egg-free, and handcrafted on pre-order around
              your personal celebration brief.
            </p>
          </div>

          {/* Asymmetrical Editorial Category Spreads */}
          <div className="mt-16 space-y-20 lg:space-y-28">
            {COLLECTION_CATEGORIES.map((category, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={category.id}
                  className="collection-spread grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    className={`relative lg:col-span-6 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className="overflow-hidden rounded-[2.25rem] p-4 transition-transform duration-500 hover:-translate-y-1 sm:p-6"
                      style={{ backgroundColor: category.accentBg }}
                    >
                      <div className="overflow-hidden rounded-[1.5rem] bg-[#FFF8EE]">
                        <img
                          src={category.featuredImage}
                          alt={category.featuredAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="aspect-[4/4.3] w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-[#C83D52]">
                      <span className="tabular-nums">{category.index}.</span>
                      <span aria-hidden="true">/</span>
                      <span>100% EGG-FREE PRE-ORDER</span>
                    </div>

                    <h3 className="mt-4 font-serif text-3xl font-semibold text-[#3D2822] sm:text-4xl lg:text-5xl">
                      {category.title}
                    </h3>

                    <p className="mt-3 font-serif text-xl italic text-[#60453D] sm:text-2xl">
                      &ldquo;{category.tagline}&rdquo;
                    </p>

                    <p className="mt-5 max-w-lg text-base leading-relaxed text-[#60453D]">
                      {category.description}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <a
                        href={buildStyleEnquiryUrl(category.title, 'Category Pre-Order Enquiry')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#3D2822] px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#FFF8EE] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C83D52]"
                      >
                        <span>ENQUIRE ABOUT {category.title.toUpperCase()}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <ButtercreamWave
          fill="#FBE0E5"
          className="absolute right-0 bottom-0 left-0 translate-y-[1px]"
        />
      </section>
    </div>
  );
}
