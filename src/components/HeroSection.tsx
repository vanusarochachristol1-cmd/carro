import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { HERO_IMAGE, INTEREST_FORM_URL, KEY_METRICS } from '../data/vehicle';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="topo" className="pt-5 sm:pt-8 pb-12 sm:pb-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl bg-[#111214] aspect-[4/5] sm:aspect-[16/9] min-h-[440px]">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fallbackTitle="Cupê Esportivo 2024 · Cinza Ágata"
            className="w-full h-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-end">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-neutral-300 tracking-wide mb-3">
                São Paulo, SP <span aria-hidden="true">·</span> Único Dono{' '}
                <span aria-hidden="true">·</span> Laudo Cautelar Aprovado
              </p>

              <h1
                className="font-display font-bold text-white tracking-tight leading-[1.08] mb-4"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', textWrap: 'balance' }}
              >
                Cupê Esportivo 2024 com procedência integral
              </h1>

              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed max-w-xl mb-7">
                Configuração Cinza Ágata com interior em couro sela, 12.400 km originais, freios
                carbono-cerâmicos e todas as revisões em concessionária autorizada.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#B92B1C] hover:bg-[#9E2316] active:scale-[0.98] text-white text-sm sm:text-base font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Tenho interesse</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#ficha-tecnica"
                  className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] text-sm font-medium text-neutral-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explorar ficha técnica</span>
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          id="destaques"
          className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-neutral-200 bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-neutral-200"
        >
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-xs font-medium text-neutral-500 mb-1.5">{metric.label}</p>
              <p className="font-mono tabular-nums text-lg sm:text-xl font-medium text-[#111214] tracking-tight">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
