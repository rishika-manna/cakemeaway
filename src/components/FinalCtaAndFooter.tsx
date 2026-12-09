import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakeryConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { FloatingCherryMotif, SugarStarMotif } from './AmbientConfectionery';

export function FinalCtaAndFooter() {
  const scrollToCakes = () => {
    document.querySelector('#our-cakes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#3D2822] text-[#FFF8EE]">
      {/* SECTION 11 — FINAL CTA */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
        {/* Warm strawberry & vanilla ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-[#C83D52]/20 blur-3xl"
        />

        <FloatingCherryMotif className="pointer-events-none absolute top-16 left-[8%] hidden h-14 w-14 animate-float-slow lg:block" />
        <SugarStarMotif
          color="#F6DE9C"
          className="pointer-events-none absolute right-[10%] bottom-24 hidden h-8 w-8 animate-float-reverse md:block"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F6B5C5]">
              OPEN FOR PRE-ORDERS · 100% VEGETARIAN
            </p>
            <h2 className="mt-4 font-serif text-5xl leading-[0.98] font-semibold text-[#FFF8EE] sm:text-6xl lg:text-7xl">
              LET&apos;S MAKE{' '}
              <span className="block italic font-normal text-[#F6B5C5]">
                SOMETHING SWEET.
              </span>
            </h2>
            <p className="mt-6 max-w-lg font-serif text-2xl italic text-[#F6DE9C] sm:text-3xl">
              Your imagination called. It wants a cake.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C83D52] px-8 py-4 text-sm font-semibold tracking-[0.06em] text-[#FFF8EE] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d94a60]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WHATSAPP YOUR CAKE DREAM</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={scrollToCakes}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF8EE]/30 px-7 py-4 text-sm font-semibold tracking-[0.06em] text-[#FFF8EE] transition-colors hover:border-[#F6B5C5] hover:bg-[#FFF8EE]/10"
              >
                <span>EXPLORE OUR CAKES</span>
              </button>
            </div>
          </div>

          {/* Closing Floating Confectionery Composition */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="animate-float-slow overflow-hidden rounded-[2.25rem] border border-[#FFF8EE]/15 bg-[#60453D]/45 p-3 shadow-2xl">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__5__a476f295.png"
                  alt="Three-tier lavender and ivory celebration cake with gold edges, ranunculus blooms, and spiral candle"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.6] w-full rounded-[1.6rem] object-cover"
                />
              </div>

              {/* Floating inset bento vignette */}
              <div className="animate-float-reverse absolute -bottom-6 -left-4 hidden w-36 overflow-hidden rounded-2xl border-2 border-[#FFF8EE] bg-[#FFF8EE] p-1.5 shadow-xl sm:block">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__2__ebbf034e.png"
                  alt="Pink ribbon bow bento cake"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEAMLESS EDITORIAL FOOTER */}
      <footer className="border-t border-[#FFF8EE]/12 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-serif text-2xl font-semibold tracking-[0.12em] text-[#FFF8EE]">
              CAKE ME AWAY
            </p>
            <p className="mt-2 text-xs tracking-[0.12em] text-[#F6B5C5]">
              100% VEGETARIAN · EGG-FREE · CUSTOMISED CLOUD BAKERY · PRE-ORDERS OPEN
            </p>
            {BAKERY_CONFIG.operatingLocation.confirmed && (
              <p className="mt-1.5 text-xs text-[#FFF8EE]/75">
                {BAKERY_CONFIG.operatingLocation.confirmedCity}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#FFF8EE]/85">
            <a href="#home" className="hover:text-[#F6B5C5]">
              Home
            </a>
            <a href="#our-cakes" className="hover:text-[#F6B5C5]">
              Our Cakes
            </a>
            <a href="#bento-cakes" className="hover:text-[#F6B5C5]">
              Bento Cakes
            </a>
            <a href="#custom-orders" className="hover:text-[#F6B5C5]">
              Custom Orders
            </a>
            <a href="#contact" className="hover:text-[#F6B5C5]">
              Contact
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#FFF8EE]/25 px-4 py-2 text-xs font-semibold tracking-[0.06em] text-[#FFF8EE] hover:border-[#F6B5C5] hover:text-[#F6B5C5]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+91 {BAKERY_CONFIG.contact.whatsappDisplay}</span>
            </a>

            <a
              href={BAKERY_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#FFF8EE]/25 px-4 py-2 text-xs font-semibold tracking-[0.06em] text-[#FFF8EE] hover:border-[#F6B5C5] hover:text-[#F6B5C5]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{BAKERY_CONFIG.contact.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-[#FFF8EE]/10 px-5 pt-6 text-xs text-[#FFF8EE]/60 sm:px-8">
          <p>
            © {new Date().getFullYear()} Cake Me Away. All cakes are 100% vegetarian &amp; baked
            fresh to pre-order.
          </p>
        </div>
      </footer>
    </div>
  );
}
