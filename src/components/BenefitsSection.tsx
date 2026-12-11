import { Database, MessageSquare, Laptop, Download } from 'lucide-react';

const BENEFITS = [
  {
    icon: Database,
    title: 'Privacidade e Isolamento Total (Supabase)',
    description:
      'A sua base de dados corre num ambiente dedicado. Nenhum outro negócio partilha a sua estrutura nem tem acesso aos históricos dos seus clientes.',
  },
  {
    icon: MessageSquare,
    title: 'Redução drástica de faltas',
    description:
      'O seu cliente recebe confirmação e lembrete automático no WhatsApp, onde lê em menos de 3 minutos e confirma ou remarca com um toque.',
  },
  {
    icon: Laptop,
    title: 'Sem complicações técnicas',
    description:
      'Entregamos tudo configurado, rápido e pronto a usar no telemóvel, tablet ou computador da receção, sem ter de instalar software pesado.',
  },
  {
    icon: Download,
    title: 'Controlo total da sua carteira',
    description:
      'Exporte os seus contactos sempre que quiser: a lista e o historial de clientes pertencem exclusivamente ao seu negócio.',
  },
] as const;

export function BenefitsSection() {
  return (
    <section aria-labelledby="beneficios-titulo" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-12 sm:mb-14">
          <h2
            id="beneficios-titulo"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance"
          >
            O que é que o seu negócio ganha logo na primeira semana
          </h2>
          <p className="text-base sm:text-lg text-[#334155]">
            Desenhado para clínicas, estética, barbearias e serviços locais que valorizam tempo,
            organização e independência.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <img
              src="/assets/aistudio/rececao-organizada_521f5bf4.jpeg"
              alt="Receção de clínica organizada com telemóvel e agenda fechada sobre o balcão de pedra e madeira"
              width={2304}
              height={1728}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover rounded-sm border border-slate-200 shadow-none"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-7 flex flex-col justify-start gap-4"
                >
                  <Icon className="w-6 h-6 text-[#0F172A]" aria-hidden="true" />

                  <div className="space-y-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
