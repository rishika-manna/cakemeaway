import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Cake Me Away on WhatsApp (7992218591)"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#C83D52] px-4 text-xs font-semibold tracking-[0.05em] text-[#FFF8EE] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#b03245] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83D52] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Order Enquiry</span>
      <span className="sm:hidden whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
