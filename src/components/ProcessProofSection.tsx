import {
  ACQUISITION_STEPS,
  ROAD_EXPERIENCE_IMAGE,
  TESTIMONIALS,
} from '../data/vehicle';
import { ResilientImage } from './ResilientImage';

export function ProcessProofSection() {
  return (
    <section id="como-funciona" className="py-16 sm:py-24">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-neutral-500 mb-2">
                Processo Transparente <span aria-hidden="true">·</span> Atendimento Direto
              </p>
              <h2
                className="font-display text-2xl sm:text-4xl font-bold text-[#111214] tracking-tight mb-8"
                style={{ textWrap: 'balance' }}
              >
                Da reserva à entrega com segurança jurídica
              </h2>

              <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                {ACQUISITION_STEPS.map((step) => (
                  <div key={step.index} className="py-5">
                    <h3 className="text-base font-semibold text-[#111214] mb-1.5">
                      <span className="font-mono text-neutral-400 mr-2.5">{step.index}</span>
                      {step.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.name}
                  className="bg-white border border-neutral-200 rounded-xl p-5 flex flex-col justify-between"
                >
                  <blockquote className="text-sm text-neutral-700 leading-relaxed mb-4">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="pt-3 border-t border-neutral-100">
                    <p className="text-sm font-semibold text-[#111214]">{item.name}</p>
                    <p className="text-xs text-neutral-500 mt-0.5">{item.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative overflow-hidden rounded-xl bg-neutral-900 w-full min-h-[340px] lg:h-full">
              <ResilientImage
                src={ROAD_EXPERIENCE_IMAGE.src}
                alt={ROAD_EXPERIENCE_IMAGE.alt}
                fallbackTitle="Experiência de Entrega & Test-Drive"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-medium text-neutral-300 mb-1">
                  Logística Nacional <span aria-hidden="true">·</span> Cegonha Fechada
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-white">
                  Atendimento presencial em São Paulo ou entrega segurada em todo o país
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
