import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { TopBar } from './TopBar';
import { type CurrentSituationOption } from '../lib/leadSession';

interface DiagnosticoPageProps {
  onNavigate: (path: '/' | '/diagnostico') => void;
}

interface DiagnosticoErrors {
  name?: string;
  businessName?: string;
  phone?: string;
  situation?: string;
}

const CONCERN_OPTIONS = [
  'Segurança e privacidade dos dados dos meus clientes',
  'Falhas técnicas ou o sistema ficar indisponível durante o horário de trabalho',
  'Dificuldade de adaptação da minha equipa ou dos clientes',
  'Custos escondidos ou contratos de fidelização',
] as const;

export function DiagnosticoPage({ onNavigate }: DiagnosticoPageProps) {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [situation, setSituation] = useState<CurrentSituationOption | ''>('');
  const [situationReason, setSituationReason] = useState('');
  const [whyAgendaPrivada, setWhyAgendaPrivada] = useState('');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [concernDetails, setConcernDetails] = useState('');
  const [errors, setErrors] = useState<DiagnosticoErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validatePhonePT = (raw: string): boolean => {
    const digitsOnly = raw.replace(/\D/g, '');
    const national = digitsOnly.startsWith('351') ? digitsOnly.slice(3) : digitsOnly;
    return /^[29]\d{8}$/.test(national);
  };

  const toggleConcern = (option: string) => {
    setConcerns((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: DiagnosticoErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Introduza o seu nome.';
    }
    if (businessName.trim().length < 2) {
      nextErrors.businessName = 'Introduza o nome do negócio ou clínica.';
    }
    if (!validatePhonePT(phone)) {
      nextErrors.phone = 'Introduza um número de telemóvel ou WhatsApp válido (9 dígitos).';
    }
    if (!situation) {
      nextErrors.situation = 'Selecione uma das duas opções sobre a sua situação atual.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      try {
        sessionStorage.setItem(
          'agendaprivada_diagnostico',
          JSON.stringify({
            name: name.trim(),
            businessName: businessName.trim(),
            phone: phone.trim(),
            situation,
            situationReason: situationReason.trim(),
            whyAgendaPrivada: whyAgendaPrivada.trim(),
            concerns,
            concernDetails: concernDetails.trim(),
            submittedAt: new Date().toISOString(),
          })
        );
      } catch {
        // Ignore storage unavailability
      }
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-hidden">
      <TopBar currentPath="/diagnostico" onNavigate={onNavigate} />

      <main className="flex-1">
        {/* Clean Light Top Section */}
        <section className="bg-white border-b border-slate-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-3">
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance leading-tight">
              Conte-nos como funciona a sua agenda hoje
            </h1>
            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              Responda a estas questões rápidas para prepararmos uma proposta e demonstração
              adaptadas à realidade do seu negócio.
            </p>
          </div>
        </section>

        {/* Independent Form Card */}
        <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="w-11 h-11 rounded-sm bg-emerald-50 border border-emerald-300 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-800" aria-hidden="true" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                      Recebemos os detalhes do seu negócio. Entraremos em contacto pelo WhatsApp em
                      breve.
                    </h2>
                    <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                      Obrigado, <strong className="text-[#0F172A]">{name.trim()}</strong>. Vamos
                      analisar o funcionamento da agenda de{' '}
                      <strong className="text-[#0F172A]">{businessName.trim()}</strong> antes da
                      nossa conversa.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="inline-flex items-center justify-center px-6 py-3 bg-[#0F172A] hover:bg-[#334155] text-white font-display font-semibold text-sm rounded-sm transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                    >
                      Voltar à página inicial
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  {/* Bloco 1: Dados de contacto */}
                  <div className="space-y-5 pb-7 border-b border-slate-200">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                      Dados de contacto
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="diag-name"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          O seu nome{' '}
                          <span className="text-[#EA580C]" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="diag-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Ex.: Sofia Martins"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'diag-error-name' : undefined}
                          className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A] ${
                            errors.name ? 'border-red-700' : 'border-slate-300'
                          }`}
                        />
                        {errors.name && (
                          <p id="diag-error-name" className="mt-1.5 text-xs font-semibold text-red-700">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="diag-business"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          Nome do negócio ou clínica{' '}
                          <span className="text-[#EA580C]" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="diag-business"
                          type="text"
                          autoComplete="organization"
                          value={businessName}
                          onChange={(e) => {
                            setBusinessName(e.target.value);
                            if (errors.businessName)
                              setErrors((prev) => ({ ...prev, businessName: undefined }));
                          }}
                          placeholder="Ex.: Clínica FisioMar"
                          aria-invalid={Boolean(errors.businessName)}
                          aria-describedby={errors.businessName ? 'diag-error-business' : undefined}
                          className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A] ${
                            errors.businessName ? 'border-red-700' : 'border-slate-300'
                          }`}
                        />
                        {errors.businessName && (
                          <p
                            id="diag-error-business"
                            className="mt-1.5 text-xs font-semibold text-red-700"
                          >
                            {errors.businessName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="diag-phone"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Número de WhatsApp ou telemóvel{' '}
                        <span className="text-[#EA580C]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="diag-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="Ex.: 912 345 678"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'diag-error-phone' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A] tabular-nums ${
                          errors.phone ? 'border-red-700' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p id="diag-error-phone" className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Bloco 2: Situação atual e motivação */}
                  <div className="space-y-5 pb-7 border-b border-slate-200">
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
                            if (errors.situation)
                              setErrors((prev) => ({ ...prev, situation: undefined }));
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
                            if (errors.situation)
                              setErrors((prev) => ({ ...prev, situation: undefined }));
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

                      {errors.situation && (
                        <p className="text-xs font-semibold text-red-700" role="alert">
                          {errors.situation}
                        </p>
                      )}
                    </fieldset>

                    {situation === 'switch_software' && (
                      <div>
                        <label
                          htmlFor="diag-motivo-transicao"
                          className="block text-sm sm:text-base font-semibold text-[#0F172A] mb-2"
                        >
                          Porque pretende transitar do software ou portal que já utiliza?
                        </label>
                        <textarea
                          id="diag-motivo-transicao"
                          rows={3}
                          value={situationReason}
                          onChange={(e) => setSituationReason(e.target.value)}
                          placeholder="Ex.: comissões elevadas, dados partilhados com concorrentes, falta de lembretes automáticos no WhatsApp, sistema pouco prático..."
                          className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                        />
                      </div>
                    )}

                    {situation === 'first_time' && (
                      <div>
                        <label
                          htmlFor="diag-motivo-primeira"
                          className="block text-sm sm:text-base font-semibold text-[#0F172A] mb-2"
                        >
                          O que o levou a procurar agora um software de agendamento pela primeira vez?
                        </label>
                        <textarea
                          id="diag-motivo-primeira"
                          rows={3}
                          value={situationReason}
                          onChange={(e) => setSituationReason(e.target.value)}
                          placeholder="Ex.: muitas faltas sem aviso, demasiado tempo perdido ao telemóvel, organizar melhor os horários..."
                          className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Bloco 3: Escolha da plataforma */}
                  <div className="pb-7 border-b border-slate-200">
                    <label
                      htmlFor="diag-porque-agendaprivada"
                      className="block text-sm sm:text-base font-semibold text-[#0F172A] mb-2"
                    >
                      Porque escolheu conhecer a AgendaPrivada PT?
                    </label>
                    <textarea
                      id="diag-porque-agendaprivada"
                      rows={3}
                      value={whyAgendaPrivada}
                      onChange={(e) => setWhyAgendaPrivada(e.target.value)}
                      placeholder="Ex.: ter uma base de dados privada só do meu negócio, confirmações automáticas por WhatsApp, acompanhamento próximo..."
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                    />
                  </div>

                  {/* Bloco 4: Principais receios */}
                  <fieldset className="space-y-4">
                    <legend className="block text-sm sm:text-base font-semibold text-[#0F172A]">
                      Quais são os seus principais receios ao utilizar este tipo de software?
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
                        htmlFor="diag-receio-detalhe"
                        className="block text-sm font-semibold text-[#0F172A] mb-2"
                      >
                        Quer explicar algum receio específico sobre segurança, falhas ou
                        funcionamento?
                      </label>
                      <textarea
                        id="diag-receio-detalhe"
                        rows={2}
                        value={concernDetails}
                        onChange={(e) => setConcernDetails(e.target.value)}
                        placeholder="Escreva aqui se tiver alguma dúvida adicional que queira esclarecer."
                        className="w-full px-3.5 py-2.5 text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border border-slate-300 rounded-sm transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A]"
                      />
                    </div>
                  </fieldset>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center text-center py-3.5 px-6 bg-[#EA580C] hover:bg-[#C2410C] active:bg-[#9A3412] text-white font-display font-bold text-sm sm:text-base rounded-sm transition-colors duration-150 cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                    >
                      Enviar pedido de diagnóstico
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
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
