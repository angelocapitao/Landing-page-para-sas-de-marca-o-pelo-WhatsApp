interface TopBarProps {
  currentPath: string;
  onNavigate: (path: '/' | '/diagnostico') => void;
}

export function TopBar({ currentPath, onNavigate }: TopBarProps) {
  const isHome = currentPath === '/';
  const isDiagnostico = currentPath === '/diagnostico';

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
        >
          AgendaPrivada PT
        </a>

        <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8 shrink-0">
          <a
            href="/"
            aria-current={isHome ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className={`text-xs sm:text-sm whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
              isHome
                ? 'font-bold text-[#0F172A] underline underline-offset-8 decoration-2'
                : 'font-medium text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            Início
          </a>

          <a
            href="/diagnostico"
            aria-current={isDiagnostico ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/diagnostico');
            }}
            className={`text-xs sm:text-sm whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
              isDiagnostico
                ? 'font-bold text-[#0F172A] underline underline-offset-8 decoration-2'
                : 'font-medium text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            Diagnóstico Gratuito
          </a>
        </nav>
      </div>
    </header>
  );
}
