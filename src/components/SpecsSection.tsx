import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INTEREST_FORM_URL, SPEC_CATEGORIES, type SpecCategory } from '../data/vehicle';

export function SpecsSection() {
  const [activeTab, setActiveTab] = useState<SpecCategory['id']>('motor');
  const currentCategory = SPEC_CATEGORIES.find((c) => c.id === activeTab) ?? SPEC_CATEGORIES[0];

  return (
    <section id="ficha-tecnica" className="py-16 sm:py-24 bg-[#111214] text-neutral-100">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-neutral-400 mb-2">
              Especificações Técnicas <span aria-hidden="true">·</span> Configuração de Fábrica
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Engenharia de precisão em cada conjunto
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Categorias da ficha técnica"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-lg self-start"
          >
            {SPEC_CATEGORIES.map((category) => {
              const selected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(category.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    selected
                      ? 'bg-white text-[#111214]'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-8 bg-white/[0.03] border border-white/10 rounded-xl p-6 sm:p-8">
            <div className="divide-y divide-white/10">
              {currentCategory.rows.map((row) => (
                <div
                  key={row.label}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6"
                >
                  <span className="text-sm text-neutral-400">{row.label}</span>
                  <span className="font-mono tabular-nums text-sm sm:text-base font-medium text-white sm:text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between bg-white/[0.04] border border-white/10 rounded-xl p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-neutral-400 mb-2">Condições Comerciais</p>
              <p className="font-mono tabular-nums text-3xl font-semibold text-white tracking-tight mb-4">
                R$ 890.000
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                Aceitamos seminovo selecionado na troca mediante avaliação presencial. Financiamento
                bancário sob consulta direta no atendimento.
              </p>

              <ul className="space-y-2.5 text-sm text-neutral-300 border-t border-white/10 pt-5">
                <li>Chassi conferido e livre de sinistro ou leilão</li>
                <li>Garantia de fábrica vigente até setembro de 2026</li>
                <li>Entrega segurada em todo o território nacional</li>
              </ul>
            </div>

            <div className="pt-8 mt-6">
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#B92B1C] hover:bg-[#9E2316] active:scale-[0.98] text-white text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Tenho interesse</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
