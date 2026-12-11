import { X, Check } from 'lucide-react';

const SHARED_PLATFORMS_CONS = [
  'Milhares de empresas a partilhar o mesmo servidor e diretório público.',
  'Os seus clientes ficam expostos a anúncios e sugestões de concorrentes no mesmo portal.',
  'Regras rígidas, comissões ocultas e mensalidades que sobem por cada novo utilizador.',
  'Base de contactos presa às condições e limitações de terceiros.',
];

const ISOLATED_SYSTEM_PROS = [
  {
    strong: 'Base de dados 100% isolada no Supabase:',
    rest: 'os dados dos seus clientes pertencem exclusivamente ao seu negócio.',
  },
  {
    strong: 'Interface própria com a sua marca:',
    rest: 'sem logótipos de terceiros nem concorrência ao lado da sua agenda.',
  },
  {
    strong: 'Lembretes automáticos no WhatsApp:',
    rest: 'mensagens enviadas diretamente para o telemóvel do cliente 24 horas antes.',
  },
  {
    strong: 'Controlo total e custo previsível:',
    rest: 'sem comissões por marcação nem surpresas na faturação mensal.',
  },
];

export function ComparisonSection() {
  return (
    <section aria-labelledby="comparacao-titulo" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <h2
            id="comparacao-titulo"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance"
          >
            Porque é que os negócios locais estão a sair dos portais de agendamento partilhado?
          </h2>
          <p className="text-base sm:text-lg text-[#334155]">
            Compare o que acontece quando os dados dos seus clientes estão numa plataforma pública ou
            numa agenda privada, criada só para o seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Column: Shared Platforms */}
          <div className="bg-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="mb-7">
                <h3 className="font-display text-xl font-bold text-[#334155]">
                  Plataformas Partilhadas
                </h3>
                <p className="text-sm text-[#334155] mt-1">
                  Ex.: Zappy e portais públicos de marcações
                </p>
              </div>

              <ul className="space-y-4">
                {SHARED_PLATFORMS_CONS.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base text-[#334155]">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-[#F1F5F9] flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5 text-[#334155]" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: AgendaPrivada PT */}
          <div className="bg-[#0F172A] rounded-2xl p-7 sm:p-9 text-white flex flex-col justify-between">
            <div>
              <div className="mb-7">
                <h3 className="font-display text-xl font-bold text-white">
                  O Seu Sistema Isolado (AgendaPrivada PT)
                </h3>
                <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                  Ambiente configurado pela DigitalAngelo, onde{' '}
                  <strong className="font-bold text-[#38BDF8]">os seus dados</strong> estão{' '}
                  <strong className="font-bold text-[#38BDF8]">100% seguros</strong>
                </p>
              </div>

              <ul className="space-y-4">
                {ISOLATED_SYSTEM_PROS.map((item) => (
                  <li key={item.strong} className="flex items-start gap-3.5 text-sm sm:text-base text-slate-100">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">
                      <strong className="font-semibold text-white">{item.strong}</strong>{' '}
                      {item.rest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
