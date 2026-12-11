import { ArrowUpRight } from 'lucide-react';
import { INTEREST_FORM_URL } from '../data/vehicle';

export function ConversionFooter() {
  return (
    <>
      <section className="pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#111214] text-white rounded-xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-medium text-neutral-400 mb-3">
                Cupê Esportivo 2024 <span aria-hidden="true">·</span> 12.400 km{' '}
                <span aria-hidden="true">·</span> R$ 890.000
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3"
                style={{ textWrap: 'balance' }}
              >
                Pronto para agendar sua visita ou receber o dossiê completo?
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Registre seu interesse no formulário oficial. Nossa equipe retorna no mesmo dia com
                laudo cautelar em PDF e horários disponíveis.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-md bg-[#B92B1C] hover:bg-[#9E2316] active:scale-[0.98] text-white text-base font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Tenho interesse</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 py-8 sm:py-10 bg-[#F7F7F5]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="font-display text-sm font-bold text-[#111214]">
              Vértice Automóveis
            </span>
            <span className="text-xs text-neutral-500">
              São Paulo, SP <span aria-hidden="true">·</span> Atendimento privado com hora marcada
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-500">
            <a href="#destaques" className="hover:text-[#111214] transition-colors">
              Destaques
            </a>
            <a href="#galeria" className="hover:text-[#111214] transition-colors">
              Galeria
            </a>
            <a href="#ficha-tecnica" className="hover:text-[#111214] transition-colors">
              Ficha Técnica
            </a>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#B92B1C] hover:underline"
            >
              Tenho interesse
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
