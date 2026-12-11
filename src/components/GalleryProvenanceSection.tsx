import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_PHOTOS, INTEREST_FORM_URL, PROVENANCE_ITEMS } from '../data/vehicle';
import { ResilientImage } from './ResilientImage';

export function GalleryProvenanceSection() {
  const [selectedId, setSelectedId] = useState(GALLERY_PHOTOS[0].id);
  const activePhoto = GALLERY_PHOTOS.find((p) => p.id === selectedId) ?? GALLERY_PHOTOS[0];

  return (
    <section id="galeria" className="py-12 sm:py-20 border-t border-neutral-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-medium text-neutral-500 mb-2">
            Galeria e Procedência <span aria-hidden="true">·</span> Inspeção Completa
          </p>
          <h2
            className="font-display text-2xl sm:text-4xl font-bold text-[#111214] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Cada detalhe documentado antes da sua visita
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-xl bg-neutral-900 aspect-[4/3] w-full">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.label}
                className="w-full h-full object-cover transition-opacity duration-200"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
                {activePhoto.caption}
              </p>

              <div className="flex items-center gap-2 shrink-0" role="tablist" aria-label="Ângulos do veículo">
                {GALLERY_PHOTOS.map((photo) => {
                  const isActive = photo.id === activePhoto.id;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(photo.id)}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B92B1C] ${
                        isActive
                          ? 'bg-[#111214] text-white'
                          : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:text-[#111214]'
                      }`}
                    >
                      {photo.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-neutral-200 rounded-xl p-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#111214] mb-6">
                Destaques de conservação
              </h3>

              <div className="divide-y divide-neutral-200">
                {PROVENANCE_ITEMS.map((item) => (
                  <div key={item.index} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="text-sm font-semibold text-[#111214] mb-1">
                      <span className="font-mono text-neutral-400 mr-2">{item.index}</span>
                      {item.title}
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-neutral-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-neutral-500">Disponível para reserva</p>
                <p className="font-mono tabular-nums text-lg font-medium text-[#111214]">
                  R$ 890.000
                </p>
              </div>

              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#B92B1C] hover:bg-[#9E2316] active:scale-[0.98] text-white text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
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
