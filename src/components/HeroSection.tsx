import { ArrowRight } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="colecao"
      className="relative bg-brand-deep text-inverse-text overflow-hidden"
    >
      {/* Desktop full-bleed editorial backdrop */}
      <div className="hidden lg:block absolute inset-0">
        <ResilientImage
          src={HERO_CAMPAIGN_IMAGE}
          alt="Campanha Outono/Inverno Atelier Rosa com duas modelos segurando bolsas estruturadas em couro preto"
          className="w-full h-full object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-gradient via-brand-gradient/85 via-45% to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px] lg:min-h-[600px] py-10 sm:py-14 lg:py-20 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-brand-light/90">
              Direto da fábrica · Pronta entrega
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-tight text-inverse-text [text-wrap:balance]">
              Menos esforço. Mais presença.
            </h1>

            <p className="text-sm sm:text-base text-brand-lighter/90 leading-relaxed max-w-xl">
              Da rotina corrida ao encontro de sexta à noite: descubra a peça que acompanha todos os seus momentos.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-primary-bg text-brand-hover hover:bg-brand-lighter font-semibold text-sm rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-text"
              >
                <span>Explorar Coleção</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              </button>

              <a
                href="#lookbook"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-brand-light hover:text-inverse-text underline underline-offset-4 transition-colors whitespace-nowrap min-h-[44px]"
              >
                Ver Lookbook
              </a>
            </div>
          </div>

          {/* Mobile / tablet clean framed campaign image */}
          <div className="lg:hidden rounded-xl overflow-hidden border border-primary-bg/15 aspect-[16/9]">
            <ResilientImage
              src={HERO_CAMPAIGN_IMAGE}
              alt="Campanha Outono/Inverno Atelier Rosa com bolsas em couro estruturado"
              className="w-full h-full object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
