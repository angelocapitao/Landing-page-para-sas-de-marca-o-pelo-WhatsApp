interface ClosingBannerProps {
  onScrollToForm: () => void;
}

export function ClosingBanner({ onScrollToForm }: ClosingBannerProps) {
  return (
    <>
      <section aria-labelledby="fecho-titulo" className="bg-[#0F172A] py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <img
              src="/assets/aistudio/espaco-preparado_96d47d2a.jpeg"
              alt="Especialista em saúde a preparar a marquesa numa sala de consulta limpa e luminosa"
              width={2304}
              height={1728}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover rounded-sm border border-slate-700 shadow-none"
            />
          </div>

          <div className="lg:col-span-7 text-center lg:text-left">
            <h2
              id="fecho-titulo"
              className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white text-balance leading-snug max-w-2xl mx-auto lg:mx-0"
            >
              Quando um cliente falta sem avisar, esse horário fica vazio e o prejuízo fica do seu
              lado.
            </h2>
            <p className="text-base md:text-lg text-[#CBD5E1] max-w-2xl mx-auto lg:mx-0 leading-relaxed mt-3 mb-7">
              Veja na prática como funciona no seu negócio. É gratuito e sem compromisso.
            </p>
            <div>
              <button
                type="button"
                onClick={onScrollToForm}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#EA580C] hover:bg-[#C2410C] active:bg-[#9A3412] text-white font-display font-semibold text-sm md:text-base rounded-full transition-colors duration-150 cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                Agendar demonstração gratuita agora
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1120] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <span className="font-display font-semibold text-white">
            AgendaPrivada PT
          </span>
          <span>
            © {new Date().getFullYear()} DigitalAngelo. Soluções de agendamento privadas em Portugal.
          </span>
        </div>
      </footer>
    </>
  );
}
