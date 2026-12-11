import { Server, ShieldCheck, MessageSquare, MapPin } from 'lucide-react';

const AUTHORITY_ITEMS = [
  {
    icon: Server,
    label: 'Base de dados isolada no Supabase',
  },
  {
    icon: ShieldCheck,
    label: 'Encriptação SSL e Conformidade RGPD',
  },
  {
    icon: MessageSquare,
    label: 'Integração Nativa WhatsApp',
  },
  {
    icon: MapPin,
    label: 'Desenvolvido e acompanhado localmente por DigitalAngelo',
  },
] as const;

export function AuthorityBar() {
  return (
    <section
      aria-label="Garantias técnicas e de segurança"
      className="bg-[#F1F5F9] py-12 sm:py-14"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {AUTHORITY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3 text-left">
                <Icon className="w-5 h-5 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#0F172A] leading-snug">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
