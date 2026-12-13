import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import logoWhite from '../assets/images/logo-white.png';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Digite um e-mail válido.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-brand-deep text-inverse-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 pb-12 border-b border-primary-bg/15">
          <div className="md:col-span-4 flex items-center">
            <a
              href="#colecao"
              className="inline-flex"
            >
              <img
                src={logoWhite}
                alt="Vanys Bolsas & Acessórios"
                className="w-40 h-auto object-contain"
              />
            </a>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-brand-highlight">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-brand-light/90">
              <li>
                <a href="#colecao" className="hover:text-inverse-text transition-colors">
                  Coleção
                </a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-inverse-text transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#lookbook" className="hover:text-inverse-text transition-colors">
                  Lookbook
                </a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-inverse-text transition-colors">
                  Encontre-nos
                </a>
              </li>
              <li>
                <a href="#artesania" className="hover:text-inverse-text transition-colors">
                  Artesania
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-brand-highlight">
              Atendimento
            </h3>
            <ul className="space-y-2 text-sm text-brand-light/90">
              <li>vanysbolsas@gmail.com</li>
              <li>Feira de Santana · Jardins, 420</li>
              <li>Seg a Sáb · 10h às 19h</li>
              <li>Troca cortesia em até 30 dias</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-brand-highlight">
              Lançamentos Privados
            </h3>
            <p className="text-sm text-brand-light/85">
              Receba acesso antecipado às tiragens limitadas da temporada.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-inverse-text bg-primary-bg/10 rounded-lg px-3.5 py-2.5">
                <Check className="w-4 h-4 shrink-0" />
                <span>Inscrição confirmada na lista.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    aria-label="Seu e-mail para receber novidades"
                    className="flex-1 min-w-0 px-3 py-2 text-sm bg-primary-bg/10 border border-primary-bg/25 rounded-lg text-inverse-text placeholder:text-brand-highlight/70 focus:outline-none focus:border-inverse-text min-h-[40px]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-bg text-brand-hover hover:bg-brand-lighter text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
                  >
                    Inscrever
                  </button>
                </div>
                {error && <p className="text-xs text-brand-highlight">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-start gap-3 text-xs text-brand-highlight/80">
          <p>© 2026 Vanys Bolsas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
