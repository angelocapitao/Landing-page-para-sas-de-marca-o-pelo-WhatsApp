import { useState, type FormEvent } from 'react';
import { CheckCircle2, Check } from 'lucide-react';
import {
  getInitialLead,
  saveQualification,
  type CurrentSituationOption,
  type InitialLeadData,
} from '../lib/leadSession';

interface ThankYouPageProps {
  onNavigateHome: () => void;
}

const CONCERN_OPTIONS = [
  'Segurança e privacidade dos dados dos meus clientes',
  'Falhas técnicas ou o sistema ficar indisponível durante o trabalho',
  'Dificuldade de adaptação da equipa ou dos clientes',
  'Custos escondidos ou fidelizações obrigatórias',
] as const;

export function ThankYouPage({ onNavigateHome }: ThankYouPageProps) {
  const [initialLead] = useState<InitialLeadData | null>(() => getInitialLead());
  const [contactFallback, setContactFallback] = useState('');
  const [situation, setSituation] = useState<CurrentSituationOption | ''>('');
  const [situationError, setSituationError] = useState('');
  const [situationReason, setSituationReason] = useState('');
  const [whyAgendaPrivada, setWhyAgendaPrivada] = useState('');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [concernDetails, setConcernDetails] = useState('');
  const [completed, setCompleted] = useState(false);

  const toggleConcern = (option: string) => {
    setConcerns((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!situation) {
      setSituationError('Selecione uma das duas opções sobre a sua situação atual.');
      return;
    }

    setSituationError('');
    saveQualification({
      contactFallback: initialLead ? undefined : contactFallback.trim() || undefined,
      currentSituation: situation,
      situationReason: situationReason.trim(),
      whyAgendaPrivada: whyAgendaPrivada.trim(),
      concerns,
      concernDetails: concernDetails.trim(),
      submittedAt: new Date().toISOString(),
    });
    setCompleted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-hidden">
      {/* Minimalist Header */}
      <header className="w-full bg-[#0F172A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            AgendaPrivada PT
          </span>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="text-xs sm:text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Voltar à página inicial
          </a>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* 1. Top Confirmation Block */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-300 rounded-sm text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
              <span>Pedido inicial registado</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance leading-tight">
              Ajude-nos a preparar uma demonstração à medida do seu negócio
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              Estes dados são opcionais, mas permitem adaptar a configuração da sua agenda privada
              antes de falarmos consigo.
            </p>

            {initialLead && (
              <p className="text-sm text-[#334155] bg-white border border-slate-200 rounded-sm px-4 py-3">
                Pedido associado a <strong className="text-[#0F172A]">{initialLead.fullName}</strong>{' '}
                ({initialLead.businessType}, contacto{' '}
                <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                  {initialLead.phone}
                </span>
                ).
              </p>
            )}
          </div>

          {/* 2. Qualification Card */}
          <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8">
            {completed ? (
              <div className="space-y-6 py-4">
                <div className="w-11 h-11 rounded-sm bg-emerald-50 border border-emerald-300 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-emerald-800" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Informação guardada com sucesso. Entraremos em contacto pelo WhatsApp em breve.
                  </h2>
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                    Com estes detalhes vamos preparar o ambiente de demonstração já adaptado à
                    realidade do seu espaço.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onNavigateHome}
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#0F172A] hover:bg-[#334155] text-white font-display font-semibold text-sm rounded-sm transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                  >
                    Voltar à página inicial
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Optional identification field shown ONLY on direct access without initial form data */}
                {!initialLead && (
                  <div>
                    <label
                      htmlFor="obrigado-contacto"
                      className="block text-sm font-semibold text-[#0F172A] mb-2"
                    >
                      O seu nome e número de WhatsApp{' '}
                      <span className="font-normal text-[#334155]">(opcional)</span>
                    </label>
                    <input
                      id="obrigado-contacto"
                      type="text"
                      value={contactFallback}
                      onChange={(e) => setContactFallback(e.target.value)}
                      placeholder="Ex.: João Ferreira, 912 345 678"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                    />
                  </div>
                )}

                {/* Pergunta 1: Required single choice with two selectable cards */}
                <fieldset className="space-y-3">
                  <legend className="block text-sm sm:text-base font-semibold text-[#0F172A]">
                    Qual é a situação atual das marcações no seu negócio?{' '}
                    <span className="text-[#EA580C]" aria-hidden="true">
                      *
                    </span>
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={situation === 'switch_software'}
                      onClick={() => {
                        setSituation('switch_software');
                        setSituationError('');
                      }}
                      className={`text-left p-4 rounded-sm border transition-colors cursor-pointer min-h-[64px] flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
                        situation === 'switch_software'
                          ? 'bg-[#F8FAFC] border-[#0F172A] ring-1 ring-[#0F172A]'
                          : 'bg-white border-slate-300 hover:border-[#334155]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          situation === 'switch_software'
                            ? 'border-[#0F172A] bg-[#0F172A]'
                            : 'border-slate-400 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {situation === 'switch_software' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </span>
                      <span className="text-sm font-medium text-[#0F172A] leading-snug">
                        Já utilizo outro software ou portal de agendamento e quero mudar
                      </span>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={situation === 'first_time'}
                      onClick={() => {
                        setSituation('first_time');
                        setSituationError('');
                      }}
                      className={`text-left p-4 rounded-sm border transition-colors cursor-pointer min-h-[64px] flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
                        situation === 'first_time'
                          ? 'bg-[#F8FAFC] border-[#0F172A] ring-1 ring-[#0F172A]'
                          : 'bg-white border-slate-300 hover:border-[#334155]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          situation === 'first_time'
                            ? 'border-[#0F172A] bg-[#0F172A]'
                            : 'border-slate-400 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {situation === 'first_time' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </span>
                      <span className="text-sm font-medium text-[#0F172A] leading-snug">
                        É a primeira vez que vou usar um software de agendamento
                      </span>
                    </button>
                  </div>

                  {situationError && (
                    <p className="text-xs font-semibold text-red-700" role="alert">
                      {situationError}
                    </p>
                  )}
                </fieldset>

                {/* Pergunta 2: Dynamic text field depending on Pergunta 1 */}
                {situation === 'switch_software' && (
                  <div>
                    <label
                      htmlFor="obrigado-motivo-atual"
                      className="block text-sm sm:text-base font-semibold text-[#0F172A] mb-2"
                    >
                      Porque pretende sair do software ou portal atual?
                    </label>
                    <textarea
                      id="obrigado-motivo-atual"
                      rows={3}
                      value={situationReason}
                      onChange={(e) => setSituationReason(e.target.value)}
                      placeholder="Ex.: comissões elevadas, dados partilhados com concorrentes, falta de lembretes no WhatsApp, dificuldade de utilização..."
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                    />
                  </div>
                )}

                {situation === 'first_time' && (
                  <div>
                    <label
                      htmlFor="obrigado-motivo-procura"
                      className="block text-sm sm:text-base font-semibold text-[#0F172A] mb-2"
                    >
                      O que o levou a procurar agora um sistema de marcações?
                    </label>
                    <textarea
                      id="obrigado-motivo-procura"
                      rows={3}
                      value={situationReason}
                      onChange={(e) => setSituationReason(e.target.value)}
                      placeholder="Ex.: muitas faltas sem aviso, demasiado tempo gasto a responder a mensagens, organizar melhor a agenda..."
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                    />
                  </div>
                )}

                {/* Pergunta 3: Free text field */}
                <div>
                  <label
                    htmlFor="obrigado-porque-agendaprivada"
                    className="block text-sm sm:text-base font-semibold text-[#0F172A] mb-2"
                  >
                    Porque escolheu conhecer a AgendaPrivada PT?
                  </label>
                  <textarea
                    id="obrigado-porque-agendaprivada"
                    rows={3}
                    value={whyAgendaPrivada}
                    onChange={(e) => setWhyAgendaPrivada(e.target.value)}
                    placeholder="Ex.: ter uma base de dados exclusiva do meu negócio, confirmações automáticas no WhatsApp, suporte próximo..."
                    className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                  />
                </div>

                {/* Pergunta 4: Multiple selection checkboxes + open field */}
                <fieldset className="space-y-4">
                  <legend className="block text-sm sm:text-base font-semibold text-[#0F172A]">
                    Quais são os seus principais receios ao utilizar um software deste tipo?
                  </legend>

                  <div className="space-y-2.5">
                    {CONCERN_OPTIONS.map((option) => {
                      const checked = concerns.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 p-3.5 rounded-sm border transition-colors cursor-pointer min-h-[48px] focus-within:ring-2 focus-within:ring-[#0F172A] focus-within:ring-offset-1 ${
                            checked
                              ? 'bg-[#F8FAFC] border-[#0F172A]'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleConcern(option)}
                            className="sr-only"
                          />
                          <span
                            className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${
                              checked
                                ? 'bg-[#0F172A] border-[#0F172A] text-white'
                                : 'bg-white border-slate-400'
                            }`}
                            aria-hidden="true"
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="text-sm text-[#0F172A] leading-snug">{option}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="pt-1">
                    <label
                      htmlFor="obrigado-receio-detalhe"
                      className="block text-sm font-semibold text-[#0F172A] mb-2"
                    >
                      Quer detalhar algum receio ou dúvida específica?{' '}
                      <span className="font-normal text-[#334155]">(opcional)</span>
                    </label>
                    <textarea
                      id="obrigado-receio-detalhe"
                      rows={2}
                      value={concernDetails}
                      onChange={(e) => setConcernDetails(e.target.value)}
                      placeholder="Escreva aqui qualquer dúvida que queira ver esclarecida na demonstração."
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                    />
                  </div>
                </fieldset>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center text-center py-3.5 px-6 bg-[#EA580C] hover:bg-[#C2410C] active:bg-[#9A3412] text-white font-display font-bold text-sm sm:text-base rounded-sm transition-colors duration-150 cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                  >
                    Enviar detalhes da demonstração
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Discreet Footer identical to main page */}
      <footer className="bg-[#0B1120] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <span className="font-display font-semibold text-white">AgendaPrivada PT</span>
          <span>
            © {new Date().getFullYear()} DigitalAngelo. Soluções de agendamento privadas em
            Portugal.
          </span>
        </div>
      </footer>
    </div>
  );
}
