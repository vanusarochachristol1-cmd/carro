import { ArrowUpRight } from 'lucide-react';
import { INTEREST_FORM_URL } from '../data/vehicle';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-neutral-200/80">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-tight text-[#111214] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92B1C]"
        >
          Vértice Automóveis
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
        >
          <a
            href="#destaques"
            className="hover:text-[#111214] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92B1C]"
          >
            Destaques
          </a>
          <a
            href="#galeria"
            className="hover:text-[#111214] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92B1C]"
          >
            Galeria
          </a>
          <a
            href="#ficha-tecnica"
            className="hover:text-[#111214] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92B1C]"
          >
            Ficha Técnica
          </a>
          <a
            href="#como-funciona"
            className="hover:text-[#111214] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B92B1C]"
          >
            Como Funciona
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={INTEREST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md bg-[#B92B1C] hover:bg-[#9E2316] active:scale-[0.98] text-white text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
          >
            <span>Tenho interesse</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
