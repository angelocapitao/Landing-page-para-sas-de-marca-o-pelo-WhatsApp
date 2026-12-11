import { useState, useRef, useEffect } from 'react';
import { Phone, Check, Copy, X } from 'lucide-react';

interface TopBarProps {
  onRequestDemo: () => void;
}

export function TopBar({ onRequestDemo }: TopBarProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setContactOpen(false);
      }
    }
    if (contactOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [contactOpen]);

  const phoneDisplay = '+351 914 820 310';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <span className="font-display text-sm sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          AgendaPrivada PT
        </span>

        <div className="relative shrink-0" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setContactOpen((prev) => !prev)}
            aria-expanded={contactOpen}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1E293B] hover:bg-[#334155] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Contacto direto por WhatsApp</span>
            <span className="sm:hidden">Contacto</span>
          </button>

          {contactOpen && (
            <div
              role="dialog"
              aria-label="Opções de contacto direto"
              className="absolute right-0 mt-2 w-72 bg-white border border-slate-300 rounded-xl p-5 text-[#0F172A] z-50"
            >
              <div className="flex items-center justify-between pb-3">
                <p className="font-display text-sm font-bold text-[#0F172A]">
                  Falar com DigitalAngelo
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  aria-label="Fechar painel de contacto"
                  className="p-2 text-[#334155] hover:text-[#0F172A] rounded-md cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#0F172A]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3">
                <a
                  href="tel:+351914820310"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#334155] rounded-full transition-colors duration-150 tabular-nums min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ligar: {phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-slate-200 rounded-full cursor-pointer transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                      <span className="text-emerald-800">Número de WhatsApp copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#334155] shrink-0" aria-hidden="true" />
                      <span>Copiar número WhatsApp</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setContactOpen(false);
                    onRequestDemo();
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-[#334155] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#0F172A]"
                >
                  Pedir contacto pelo formulário
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
