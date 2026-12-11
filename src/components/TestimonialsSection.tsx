import { useState } from 'react';

interface Testimonial {
  name: string;
  initials: string;
  business: string;
  location: string;
  quote: string;
  imageSrc: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Dra. Sofia Martins',
    initials: 'SM',
    business: 'Clínica FisioMar',
    location: 'Esposende',
    quote:
      'Desde que passámos as confirmações para o WhatsApp automático, as faltas nas sessões caíram logo na primeira semana, e sei que a base de dados é só nossa.',
    imageSrc: '/src/assets/images/avatar_sofia_martins_1796983289105.jpg',
  },
  {
    name: 'Ricardo Ferreira',
    initials: 'RF',
    business: 'Barbearia Corte Fino',
    location: 'Barcelos',
    quote:
      'Antes perdia tempo a responder a mensagens à noite para marcar cortes. Agora os clientes marcam sozinhos e recebem o aviso no telemóvel.',
    imageSrc: '/src/assets/images/avatar_ricardo_ferreira_1796983289427.jpg',
  },
  {
    name: 'Carla Azevedo',
    initials: 'CA',
    business: 'Espaço Beleza e Bem-Estar',
    location: 'Braga',
    quote:
      'Não queria meter os dados das minhas clientes num portal onde aparecem outros salões ao lado. Ter um sistema próprio fez toda a diferença.',
    imageSrc: '/src/assets/images/avatar_carla_azevedo_1796983287651.jpg',
  },
];

function TestimonialAvatar({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-12 h-12 rounded-full bg-[#0F172A] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-12 h-12 rounded-full object-cover shrink-0"
    />
  );
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testemunhos-titulo" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <h2
            id="testemunhos-titulo"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance"
          >
            Negócios no Norte de Portugal que já controlam a sua própria agenda
          </h2>
          <p className="text-base sm:text-lg text-[#334155]">
            Resultados reais das equipas que deixaram os registos em papel e os portais
            partilhados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="bg-[#F8FAFC] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-7"
            >
              <blockquote className="text-sm sm:text-base text-[#0F172A] leading-relaxed">
                “{item.quote}”
              </blockquote>

              <figcaption className="flex items-center gap-3.5">
                <TestimonialAvatar src={item.imageSrc} alt={item.name} initials={item.initials} />
                <div>
                  <div className="font-display text-sm font-bold text-[#0F172A]">{item.name}</div>
                  <div className="text-xs text-[#334155]">
                    {item.business}, {item.location}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
