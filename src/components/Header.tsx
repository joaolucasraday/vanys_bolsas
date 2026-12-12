import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import logo from '../assets/images/logo.png';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { href: '#topo', label: 'Coleção' },
  { href: '#catalogo', label: 'Catálogo' },
 // { href: '#lookbook', label: 'Lookbook' },
  { href: '#localizacao', label: 'Encontre-nos' },
  { href: '#artesania', label: 'Artesania' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 10);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b border-transparent bg-transparent text-white backdrop-blur-0 transition-all duration-300 ease-[ease]${isScrolled ? ' site-header-scrolled' : ''}`}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="site-header-logo inline-flex shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand rounded-sm"
        >
          <img
            src={logo}
            alt="Vanys Bolsas & Acessórios"
            className="site-header-logo-image h-12 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="site-header-nav hidden md:flex items-center gap-8 text-sm font-medium text-white"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="site-header-link text-white hover:text-brand transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand rounded-sm select-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="site-header-cart inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-transparent border border-white hover:bg-brand-hover rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            aria-label={`Abrir sacola de compras com ${cartCount} itens`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span className="tabular-nums">Sacola ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="site-header-menu-button md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white bg-transparent text-white hover:bg-muted-bg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="site-header-mobile-nav md:hidden border-t border-white bg-transparent px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="site-header-mobile-link block px-3 py-2.5 text-sm font-medium text-white hover:bg-tertiary-bg hover:text-brand rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
