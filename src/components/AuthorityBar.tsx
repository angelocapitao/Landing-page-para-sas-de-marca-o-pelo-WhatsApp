import { Server, ShieldCheck, MessageSquare, MapPin } from 'lucide-react';

const AUTHORITY_ITEMS = [
  {
    icon: Server,
    label: 'Base de dados isolada no Supabase',
  },
  {
    icon: ShieldCheck,
    label: 'Encriptação SSL e conformidade com o RGPD',
  },
  {
    icon: MessageSquare,
    label: 'Integração nativa com WhatsApp',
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
      className="bg-white py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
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
