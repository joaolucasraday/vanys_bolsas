import { ArrowUpRight, Clock3, MapPin } from 'lucide-react';

const LOCATION_QUERY = 'Senai, Feira de Santana';
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const mapUrl = GOOGLE_MAPS_API_KEY
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&q=${encodeURIComponent(LOCATION_QUERY)}`
  : `https://maps.google.com/maps?q=${encodeURIComponent(LOCATION_QUERY)}&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOCATION_QUERY)}`;

export function LocationSection() {
  return (
    <section
      id="localizacao"
      className="bg-secondary-bg border-y border-primary-border/70 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-brand tracking-wide">
                Visite nossa fábrica
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-primary-text [text-wrap:balance]">
                Encontre a Vanys
              </h2>
              <p className="text-sm text-tertiary-text leading-relaxed">
                Venha conhecer de perto nossas bolsas e acessórios. Estamos na Av. Eduardo Fróes da Mota, em Feira de Santana.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-brand shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-primary-text">
                    Av. Eduardo Fróes da Mota · Campo Limpo, 5000
                  </h3>
                  <p className="text-sm text-tertiary-text">Feira de Santana — BA</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3
                  className="w-5 h-5 text-brand shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-primary-text">
                    Horário de atendimento
                  </h3>
                  <p className="text-sm text-tertiary-text">
                    Segunda a sábado · 8h às 18h
                  </p>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-inverse-text transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Como chegar
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8 overflow-hidden rounded-xl border border-primary-border bg-primary-bg shadow-sm">
            <iframe
              title="Mapa para encontrar a Vanys Bolsas nos Jardins, São Paulo"
              src={mapUrl}
              className="block aspect-[4/3] w-full sm:aspect-[16/9]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}