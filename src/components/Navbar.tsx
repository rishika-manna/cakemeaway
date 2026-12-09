import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight, Instagram } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakeryConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Cakes', href: '#our-cakes' },
  { label: 'Bento Cakes', href: '#bento-cakes' },
  { label: 'Custom Orders', href: '#custom-orders' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#60453D]/12 bg-[#FFF8EE]/95 shadow-xs'
            : 'border-b border-[#60453D]/8 bg-[#FFF8EE]/90'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-serif text-lg font-semibold tracking-[0.1em] text-[#3D2822] whitespace-nowrap shrink-0 transition-colors hover:text-[#C83D52] sm:text-xl"
          >
            CAKE ME AWAY
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#60453D]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#3D2822]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#C83D52] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C83D52] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#FFF8EE] whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#b03245] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83D52]"
            >
              <span>ORDER YOUR CAKE</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#60453D]/20 text-[#3D2822] transition-colors hover:bg-[#FBE0E5]/60 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FBE0E5] px-6 py-6 text-[#3D2822]"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl font-semibold tracking-[0.1em]">
                CAKE ME AWAY
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#60453D]/25 bg-[#FFF8EE] text-[#3D2822]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="font-serif text-3xl font-medium tracking-tight text-[#3D2822] transition-colors hover:text-[#C83D52]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#60453D]/15 pt-5">
              <p className="text-xs tracking-[0.12em] text-[#60453D]">
                100% VEGETARIAN · EGG-FREE · PRE-ORDERS OPEN
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C83D52] px-6 py-3.5 text-sm font-semibold text-[#FFF8EE] whitespace-nowrap"
                >
                  <span>ORDER YOUR CAKE</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BAKERY_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Cake Me Away on Instagram"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#60453D]/25 bg-[#FFF8EE] text-[#3D2822]"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
