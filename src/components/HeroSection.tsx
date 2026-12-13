import { ArrowRight } from 'lucide-react';
import HERO_IMG from '../assets/images/hero3.png';
import { ResilientImage } from './ResilientImage';
import { MdOutlineChat } from "react-icons/md";
import { BsChat } from 'react-icons/bs';
import { RiChat1Line } from 'react-icons/ri';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="colecao"
      className="relative min-h-screen min-h-[100svh] bg-brand-deep text-inverse-text overflow-hidden"
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMG}
          alt="Campanha de bolsas com duas modelos usando bolsas pretas"
          className="w-full h-full object-cover object-top"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-gradient via-brand-gradient/45 via-45% to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-screen min-h-[100svh] py-24 sm:py-28 lg:py-20 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-brand-light/90">
              Direto da fábrica · Pronta entrega
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-tight text-inverse-text [text-wrap:balance]">
              Da nossa produção para seus momentos.
            </h1>

            <p className="text-sm sm:text-base text-brand-lighter/90 leading-relaxed max-w-xl">
              Modelos produzidos pela Vanys, com qualidade, praticidade e pronta entrega. Escolha sua favorita e faça seu pedido diretamente pelo WhatsApp.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-primary-bg text-brand-hover hover:bg-brand-lighter font-semibold text-sm rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-text"
              >
                <span>Ver catálogo</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              </button>

                
                <a
                  href="https://wa.me/5575998814822"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex gap-2 items-center px-3 py-2 text-sm font-medium text-brand-light hover:text-inverse-text underline underline-offset-4 transition-colors whitespace-nowrap min-h-[44px]"
                > 
                  <RiChat1Line size={18}/>
                  Fale pelo WhatsApp
                </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
