import { useEffect, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { InteractiveHeroPreview } from './components/InteractiveHeroPreview';
import { LeadCaptureForm } from './components/LeadCaptureForm';
import { ComparisonSection } from './components/ComparisonSection';
import { BenefitsSection } from './components/BenefitsSection';
import { AuthorityBar } from './components/AuthorityBar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ClosingBanner } from './components/ClosingBanner';
import { ThankYouPage } from './components/ThankYouPage';
import { DiagnosticoPage } from './components/DiagnosticoPage';

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: '/' | '/diagnostico') => {
    const normalized = normalizePath(path);
    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0 });
  };

  const handleScrollToForm = () => {
    const formEl = document.getElementById('formulario-demo');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  if (currentPath === '/diagnostico') {
    return <DiagnosticoPage onNavigate={navigateTo} />;
  }

  if (currentPath === '/obrigado') {
    return <ThankYouPage onNavigate={navigateTo} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] overflow-x-hidden">
      <TopBar currentPath="/" onNavigate={navigateTo} />

      <main className="flex-1">
        <section className="bg-[#0F172A] text-white pt-10 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-12">
              <h1 className="font-display text-[clamp(1.85rem,3.4vw,3rem)] font-extrabold tracking-tight text-white text-balance leading-[1.15]">
                Uma agenda só sua, com confirmações no WhatsApp.
              </h1>
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
                Ao contrário das plataformas partilhadas onde milhares de negócios misturam dados no
                mesmo portal, a sua clínica ou espaço recebe uma agenda exclusiva, isolada e 100%
                sob o seu controlo.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7">
                <InteractiveHeroPreview />
              </div>
              <div className="lg:col-span-5">
                <LeadCaptureForm nameInputRef={nameInputRef} />
              </div>
            </div>
          </div>
        </section>

        <AuthorityBar />

        <ComparisonSection />

        <BenefitsSection />

        <TestimonialsSection />

        <ClosingBanner onScrollToForm={handleScrollToForm} />
      </main>
    </div>
  );
}
