import { useState, type FormEvent, type RefObject } from 'react';
import { CheckCircle2, Phone, Copy, Check } from 'lucide-react';
import { saveInitialLead } from '../lib/leadSession';

interface LeadCaptureFormProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  onSuccessNavigate: () => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  businessType?: string;
}

const BUSINESS_TYPES = [
  'Clínica / Saúde',
  'Estética / Cabeleireiro',
  'Barbearia',
  'Outro Serviço Local',
] as const;

export function LeadCaptureForm({ nameInputRef, onSuccessNavigate }: LeadCaptureFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validatePhonePT = (raw: string): boolean => {
    const digitsOnly = raw.replace(/\D/g, '');
    const national = digitsOnly.startsWith('351') ? digitsOnly.slice(3) : digitsOnly;
    return /^[29]\d{8}$/.test(national);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Introduza o seu nome e apelido.';
    }
    if (!validatePhonePT(phone)) {
      nextErrors.phone = 'Introduza um número de telemóvel português válido (9 dígitos).';
    }
    if (!businessType) {
      nextErrors.businessType = 'Selecione o tipo de negócio.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      saveInitialLead({
        fullName: fullName.trim(),
        phone: phone.trim(),
        businessType,
        submittedAt: new Date().toISOString(),
      });
      setSubmitted(true);
      onSuccessNavigate();
    }
  };

  const handleEdit = () => {
    setSubmitted(false);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('+351 914 820 310');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      id="formulario-demo"
      className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full"
    >
      {submitted ? (
        <div className="flex flex-col justify-center h-full space-y-5 py-4">
          <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-800" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug">
              Pedido de demonstração registado
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Obrigado, <strong className="text-[#0F172A]">{fullName.trim()}</strong>. A equipa da{' '}
              <strong className="text-[#0F172A]">DigitalAngelo</strong> irá enviar uma mensagem pelo
              WhatsApp para o número{' '}
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                {phone.trim()}
              </span>{' '}
              para agendar os 10 minutos de demonstração para{' '}
              <strong className="text-[#0F172A]">{businessType}</strong>.
            </p>
          </div>

          <div className="bg-[#F8FAFC] rounded-xl p-5 space-y-3 text-sm text-[#334155]">
            <p className="font-semibold text-[#0F172A]">
              Prefere falar connosco de imediato?
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="tel:+351914820310"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-bold text-sm rounded-full transition-colors duration-150 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ligar agora: +351 914 820 310</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-white hover:bg-slate-100 text-[#0F172A] font-semibold text-xs rounded-full transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#0F172A]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                    <span className="text-emerald-800">Número de WhatsApp copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#334155] shrink-0" aria-hidden="true" />
                    <span>Copiar número de WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleEdit}
            className="text-xs font-semibold text-[#334155] hover:text-[#0F172A] underline underline-offset-4 self-start cursor-pointer min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#0F172A]"
          >
            Alterar dados do pedido
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-between h-full space-y-5">
          <div className="space-y-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] leading-snug">
              Peça uma demonstração gratuita para o seu negócio
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              Veja em 10 minutos como funciona a sua agenda exclusiva antes de tomar qualquer
              decisão.
            </p>
          </div>

          <div className="space-y-4">
            {/* Field 1: Nome e Apelido */}
            <div>
              <label
                htmlFor="demo-fullname"
                className="block text-sm font-semibold text-[#0F172A] mb-1.5"
              >
                Nome e Apelido
              </label>
              <input
                ref={nameInputRef}
                id="demo-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Ex.: João Ferreira"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A] ${
                  errors.fullName ? 'border-red-700' : 'border-slate-300'
                }`}
              />
              {errors.fullName && (
                <p id="error-fullname" className="mt-1.5 text-xs font-semibold text-red-700">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Field 2: Telemóvel / WhatsApp */}
            <div>
              <label
                htmlFor="demo-phone"
                className="block text-sm font-semibold text-[#0F172A] mb-1.5"
              >
                Telemóvel / WhatsApp
              </label>
              <input
                id="demo-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Ex.: 912 345 678"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
                className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] placeholder:text-slate-500 bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A] tabular-nums ${
                  errors.phone ? 'border-red-700' : 'border-slate-300'
                }`}
              />
              {errors.phone && (
                <p id="error-phone" className="mt-1.5 text-xs font-semibold text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Field 3: Tipo de Negócio */}
            <div>
              <label
                htmlFor="demo-business"
                className="block text-sm font-semibold text-[#0F172A] mb-1.5"
              >
                Tipo de Negócio
              </label>
              <select
                id="demo-business"
                name="businessType"
                value={businessType}
                onChange={(e) => {
                  setBusinessType(e.target.value);
                  if (errors.businessType)
                    setErrors((prev) => ({ ...prev, businessType: undefined }));
                }}
                aria-invalid={Boolean(errors.businessType)}
                aria-describedby={errors.businessType ? 'error-business' : undefined}
                className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm sm:text-base text-[#0F172A] bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#0F172A] cursor-pointer ${
                  errors.businessType ? 'border-red-700' : 'border-slate-300'
                }`}
              >
                <option value="">Selecione uma opção</option>
                {BUSINESS_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.businessType && (
                <p id="error-business" className="mt-1.5 text-xs font-semibold text-red-700">
                  {errors.businessType}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="submit"
              className="w-full flex items-center justify-center text-center leading-snug py-3.5 px-5 bg-[#EA580C] hover:bg-[#C2410C] active:bg-[#9A3412] text-white font-display font-bold text-sm sm:text-[15px] rounded-full transition-colors duration-150 cursor-pointer min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              Marque já a sua avaliação 100% gratuita
            </button>

            <p className="text-xs text-[#334155] text-center">
              Os seus dados estão 100% protegidos e nunca serão partilhados.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
