import { useState } from 'react';
import {
  Calendar,
  MessageSquare,
  CheckCircle2,
  Clock,
  Check,
  CheckCheck,
  RotateCcw,
  CalendarClock,
} from 'lucide-react';

type PreviewTab = 'agenda' | 'whatsapp';
type SimulationState = 'pending' | 'confirmed' | 'reschedule_picker' | 'rescheduled';

export function InteractiveHeroPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('agenda');
  const [simState, setSimState] = useState<SimulationState>('pending');
  const [newTime, setNewTime] = useState<string>('14:30');

  const handleConfirm = () => {
    setSimState('confirmed');
  };

  const handleOpenReschedule = () => {
    setSimState('reschedule_picker');
  };

  const handleSelectNewTime = (slot: string) => {
    setNewTime(slot);
    setSimState('rescheduled');
  };

  const handleReset = () => {
    setSimState('pending');
    setNewTime('14:30');
  };

  const confirmedCount = simState === 'confirmed' || simState === 'rescheduled' ? 3 : 2;

  return (
    <div className="bg-white rounded-2xl flex flex-col h-full">
      {/* Mode Switcher Toolbar */}
      <div className="bg-[#F8FAFC] rounded-t-2xl px-4 sm:px-6 py-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span className="font-display text-sm font-bold text-[#0F172A]">
            Agenda Clínica FisioMar
          </span>
          <span className="font-mono text-xs font-medium text-[#334155]">
            agenda.clinicafisiomar.pt
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Pré-visualização do sistema"
          className="grid grid-cols-1 sm:grid-cols-2 gap-1 p-1 bg-slate-200 rounded-xl w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'agenda'}
            onClick={() => setActiveTab('agenda')}
            className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
              activeTab === 'agenda'
                ? 'bg-white text-[#0F172A]'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Vista da agenda (painel privado)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'whatsapp'}
            onClick={() => setActiveTab('whatsapp')}
            className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
              activeTab === 'whatsapp'
                ? 'bg-white text-[#0F172A]'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Simulação de lembrete WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Interactive Stage */}
      <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between bg-white rounded-b-2xl">
        {activeTab === 'agenda' ? (
          <div className="space-y-5">
            {/* Agenda Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                  Marcações de amanhã: sábado, 12 de dezembro
                </h2>
                <p className="text-xs sm:text-sm text-[#334155] mt-0.5">
                  Clínica FisioMar, Sala 1 e Sala 2 em ambiente isolado no Supabase
                </p>
              </div>
              <div className="text-right tabular-nums">
                <span className="text-xs font-semibold text-[#0F172A]">
                  {confirmedCount} de 3 confirmadas
                </span>
              </div>
            </div>

            {/* Appointments List */}
            <div className="space-y-2">
              {/* Row 1 */}
              <div className="p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F8FAFC]">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums w-12 shrink-0">
                    09:30
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">Tiago Mendes</p>
                    <p className="text-xs text-[#334155]">Sessão de Fisioterapia (45 min)</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                  <span>Confirmado via WhatsApp</span>
                </div>
              </div>

              {/* Row 2 (Interactive Linked Row) */}
              {simState !== 'rescheduled' && (
                <div className="p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F1F5F9]">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums w-12 shrink-0">
                      10:30
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Beatriz Costa</p>
                      <p className="text-xs text-[#334155]">Avaliação Postural com a Dra. Sofia</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {simState === 'confirmed' ? (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-800 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Confirmado via WhatsApp</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                          <Clock className="w-3.5 h-3.5 text-amber-800 shrink-0" aria-hidden="true" />
                          <span>Lembrete enviado (24h)</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTab('whatsapp')}
                          className="text-xs font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#334155] cursor-pointer whitespace-nowrap min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#0F172A]"
                        >
                          Simular resposta
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Row 3 */}
              <div className="p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F8FAFC]">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums w-12 shrink-0">
                    11:30
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">Manuel Oliveira</p>
                    <p className="text-xs text-[#334155]">Reabilitação Desportiva (45 min)</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                  <span>Confirmado via WhatsApp</span>
                </div>
              </div>

              {/* Row 4 (Updated slot if rescheduled) */}
              <div className="p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F8FAFC]">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums w-12 shrink-0">
                    {simState === 'rescheduled' ? newTime : '14:30'}
                  </span>
                  <div>
                    {simState === 'rescheduled' ? (
                      <>
                        <p className="text-sm font-semibold text-[#0F172A]">Beatriz Costa</p>
                        <p className="text-xs text-[#334155]">
                          Avaliação Postural, remarcada pelo cliente
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-semibold text-[#334155]">Horário disponível</p>
                        <p className="text-xs text-[#334155]">Aberto para marcação direta</p>
                      </>
                    )}
                  </div>
                </div>
                <div>
                  {simState === 'rescheduled' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                      <CalendarClock
                        className="w-4 h-4 text-emerald-800 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Remarcada via WhatsApp</span>
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#334155]">Disponível</span>
                  )}
                </div>
              </div>
            </div>

            {/* Helper Prompt */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs text-[#334155]">
              <span>
                Os clientes confirmam ou remarcam diretamente no WhatsApp sem precisar de ligar.
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('whatsapp')}
                className="font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#334155] cursor-pointer whitespace-nowrap min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#0F172A]"
              >
                Ver mensagem automática WhatsApp
              </button>
            </div>
          </div>
        ) : (
          /* WhatsApp Simulation Mode */
          <div className="flex flex-col justify-between h-full space-y-4">
            <div className="rounded-xl overflow-hidden bg-[#EFEAE2]">
              {/* WhatsApp Header */}
              <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#054D44] flex items-center justify-center font-display text-xs font-bold">
                    FM
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight">Clínica FisioMar</p>
                    <p className="text-xs text-emerald-50">
                      Conta comercial: lembrete automático
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-emerald-50 tabular-nums">
                  24h antes
                </span>
              </div>

              {/* Chat Canvas */}
              <div className="p-4 space-y-3 text-sm">
                {/* Outbound Automated Reminder */}
                <div className="max-w-[92%] bg-white rounded-xl rounded-tl-none p-4 space-y-2.5 text-[#0F172A]">
                  <p className="leading-relaxed text-sm">
                    Olá <strong>Beatriz</strong>. Lembramos a sua marcação na{' '}
                    <strong>Clínica FisioMar</strong> para amanhã,{' '}
                    <strong>12 de dezembro</strong>, às{' '}
                    <strong className="font-mono tabular-nums">10:30</strong> com a{' '}
                    <strong>Dra. Sofia Martins</strong>.
                  </p>
                  <p className="text-sm text-[#334155]">
                    Para evitar esquecimentos, confirme ou escolha outro horário abaixo:
                  </p>
                  <div className="flex items-center justify-end gap-1 text-xs text-[#334155] tabular-nums">
                    <span>10:30</span>
                    <CheckCheck className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                  </div>

                  {/* Interactive WhatsApp Action Buttons */}
                  {simState === 'pending' && (
                    <div className="pt-2 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleConfirm}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold rounded-full transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Confirmar</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleOpenReschedule}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] text-xs font-semibold rounded-full transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                      >
                        <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Remarcar</span>
                      </button>
                    </div>
                  )}

                  {simState === 'reschedule_picker' && (
                    <div className="pt-2 space-y-2">
                      <p className="text-xs font-semibold text-[#0F172A]">
                        Escolha o novo horário disponível para amanhã:
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleSelectNewTime('14:30')}
                          className="py-2.5 px-3 bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer font-mono tabular-nums min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                        >
                          Amanhã às 14:30
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectNewTime('16:00')}
                          className="py-2.5 px-3 bg-[#0F172A] hover:bg-[#334155] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer font-mono tabular-nums min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                        >
                          Amanhã às 16:00
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Client Reply Bubble */}
                {simState === 'confirmed' && (
                  <>
                    <div className="ml-auto max-w-[82%] bg-[#D9FDD3] rounded-xl rounded-tr-none p-3.5 text-[#0F172A]">
                      <p className="text-sm">
                        Confirmado, estarei presente amanhã às 10:30. Obrigada.
                      </p>
                      <div className="flex items-center justify-end gap-1 text-xs text-[#334155] mt-1 tabular-nums">
                        <span>10:32</span>
                        <CheckCheck className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="max-w-[88%] bg-white rounded-xl rounded-tl-none p-3.5 text-[#0F172A]">
                      <p className="text-sm">
                        Perfeito, Beatriz. A sua marcação ficou confirmada automaticamente na nossa
                        agenda. Até amanhã.
                      </p>
                    </div>
                  </>
                )}

                {simState === 'rescheduled' && (
                  <>
                    <div className="ml-auto max-w-[82%] bg-[#D9FDD3] rounded-xl rounded-tr-none p-3.5 text-[#0F172A]">
                      <p className="text-sm">
                        Prefiro remarcar para amanhã às <strong className="font-mono">{newTime}</strong>, se
                        possível.
                      </p>
                      <div className="flex items-center justify-end gap-1 text-xs text-[#334155] mt-1 tabular-nums">
                        <span>10:33</span>
                        <CheckCheck className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="max-w-[88%] bg-white rounded-xl rounded-tl-none p-3.5 text-[#0F172A]">
                      <p className="text-sm">
                        Alteração registada com sucesso. A sua consulta passou para amanhã às{' '}
                        <strong className="font-mono">{newTime}</strong>. Obrigado por avisar.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
              <span>
                {simState === 'pending'
                  ? 'Clique em "Confirmar" ou "Remarcar" para testar a atualização na agenda.'
                  : 'Estado sincronizado em tempo real com o painel privado.'}
              </span>
              <div className="flex items-center gap-4">
                {simState !== 'pending' && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#334155] hover:text-[#0F172A] cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#0F172A]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Repor simulação</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTab('agenda')}
                  className="font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#334155] cursor-pointer whitespace-nowrap min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#0F172A]"
                >
                  Ver alteração na agenda
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
