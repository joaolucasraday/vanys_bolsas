import heroCampaignImg from '../assets/images/hero_campaign_models_1794574604868.jpg';
import heroEditorialImg from '../assets/images/hero_editorial_berry_1794574621859.jpg';
import lookbookToteImg from '../assets/images/lookbook_editorial_tote_1794574607238.jpg';
import lookbookWovenImg from '../assets/images/lookbook_editorial_woven_1794574607203.jpg';
import lookbookEveningImg from '../assets/images/lookbook_editorial_evening_1794574622593.jpg';
import lookbookCityImg from '../assets/images/lookbook_editorial_city_1794574622242.jpg';

import { CategoryKey, LookbookEntry, Product } from '../types/shop';

const catalogImageFiles = import.meta.glob<string>(
  '../assets/images/catalog/*.{png,webp}',
  { eager: true, import: 'default' }
);

const catalogImage = (filename: string): string => {
  const image = catalogImageFiles[`../assets/images/catalog/${filename}`];
  if (!image) {
    throw new Error(`Imagem do catálogo não encontrada: ${filename}`);
  }
  return image;
};

export const HERO_CAMPAIGN_IMAGE = heroCampaignImg;
export const HERO_EDITORIAL_IMAGE = heroEditorialImg;

export const CATEGORY_OPTIONS: { key: CategoryKey; label: string }[] = [
  { key: 'destaques', label: 'Destaques' },
  { key: 'bolsasTermicas', label: 'Bolsas térmicas' },
  { key: 'necessaires', label: 'Necessaires' },
  { key: 'acessorios', label: 'Acessórios' },
  { key: 'todas', label: 'Todas' },
];

type ProductCategory = Exclude<CategoryKey, 'todas'>;

interface CatalogEntry {
  id: string;
  name: string;
  category: ProductCategory[];
  price: number;
  image: string;
  gallery?: string[];
  availability?: Product['availability'];
}

const categoryLabels: Record<ProductCategory, string> = {
  bolsasTermicas: 'Bolsas térmicas',
  necessaires: 'Necessaires',
  acessorios: 'Acessórios',
  destaques: 'Destaques'
};

const createProduct = (entry: CatalogEntry): Product => {
  const variant = {
    name: 'Conforme a foto',
    hex: '#9A6B45',
    image: entry.image,
  };

  return {
    id: entry.id,
    name: entry.name,
    category: entry.category,
    categoryLabel: entry.category
      .map((category) => categoryLabels[category])
      .join(' · '),
    material:
      entry.category.every(
        (category) =>
          category === 'necessaires' || category === 'acessorios'
      )
        ? 'Acessório'
        : 'Material térmico',
    price: entry.price,
    availability: entry.availability || 'Disponível',
    shortDescription:
      'Consulte os detalhes e as medidas deste produto com nosso atendimento.',
    dimensions: 'Consulte as medidas do produto.',
    craftNote: 'Consulte opções e disponibilidade pelo WhatsApp.',
    gallery: entry.gallery || [entry.image],
    variants: [variant],
  };
};

const catalogEntries: CatalogEntry[] = [
  {
    id: 'bag-classica-termica-p',
    name: 'Bag clássica térmica P',
    category: ['bolsasTermicas', 'destaques'],
    price: 115,
    image: catalogImage('Bag clássica térmica P.webp'),
    gallery: [
      catalogImage('Bag clássica térmica P.webp'),
      catalogImage('Bag clássica térmica P2.webp'),
    ],
  },
  {
    id: 'bolsa-classica-termica-m',
    name: 'Bolsa clássica Térmica M',
    category: ['bolsasTermicas', 'destaques'],
    price: 129,
    image: catalogImage('Bolsa clássica Térmica M.webp'),
    gallery: [
      catalogImage('Bolsa clássica Térmica M.webp'),
      catalogImage('Bolsa clássica Térmica M2.webp'),
      catalogImage('Bolsa clássica Térmica M3.webp'),
      catalogImage('Bolsa clássica Térmica M4.webp'),
      catalogImage('Bolsa clássica Térmica M5.webp'),
      catalogImage('Bolsa clássica Térmica M6.webp'),
      catalogImage('Bolsa clássica Térmica M7.webp'),
      catalogImage('Bolsa clássica Térmica M8.webp'),
    ],
  },
  {
    id: 'porta-garrafa',
    name: 'Porta garrafa (vinho/água)',
    category: ['acessorios', 'destaques'],
    price: 129,
    image: catalogImage('Porta garrafa.webp'),
    gallery: [
      catalogImage('Porta garrafa.webp'),
      catalogImage('Porta garrafa2.webp'),
      catalogImage('Porta garrafa3.webp'),
      catalogImage('Porta garrafa4.webp'),
    ],
  },
  {
    id: 'bolsa-classica-g',
    name: 'Bolsa clássica G',
    category: ['bolsasTermicas'],
    price: 179,
    image: catalogImage('Bolsa clássica G.webp'),
    gallery: [
      catalogImage('Bolsa clássica G.webp'),
      catalogImage('Bolsa clássica G2.webp'),
    ],
  },
  {
    id: 'bolsa-max-termica-166',
    name: 'Bolsa Max térmica',
    category: ['bolsasTermicas', 'destaques'],
    price: 166,
    image: catalogImage('Bolsa Max térmica.webp'),
    gallery: [
      catalogImage('Bolsa Max térmica.webp'),
      catalogImage('Bolsa Max térmica2.webp'),
      catalogImage('Bolsa Max térmica3.webp'),
      catalogImage('Bolsa Max térmica4.webp'),
      catalogImage('Bolsa Max térmica5.webp'),
      catalogImage('Bolsa Max térmica6.webp'),
      catalogImage('Bolsa Max térmica7.webp'),
      catalogImage('Bolsa Max térmica8.webp'),
    ],
  },
  {
    id: 'necessaire-maleta',
    name: 'Necessaire Maleta',
    category: ['necessaires', 'destaques'],
    price: 85,
    image: catalogImage('Nécessaire Maleta.webp'),
    gallery: [
      catalogImage('Nécessaire Maleta.webp'),
      catalogImage('Nécessaire Maleta2.webp'),
      catalogImage('Nécessaire Maleta3.webp'),
      catalogImage('Nécessaire Maleta4.webp'),
      catalogImage('Nécessaire Maleta5.webp'),
      catalogImage('Nécessaire Maleta6.webp'),
    ],
  },
  {
    id: 'mini-box-termica-rosa',
    name: 'Mini Box térmica rosa',
    category: ['bolsasTermicas', 'destaques'],
    price: 69,
    image: catalogImage('Mini Box térmica rosa.webp'),
  },
  {
    id: 'frasqueira-luxo',
    name: 'Frasqueira luxo',
    category: ['bolsasTermicas', 'destaques'],
    price: 105,
    image: catalogImage('Frasqueira luxo.webp'),
    gallery: [
      catalogImage('Frasqueira luxo.webp'),
      catalogImage('Frasqueira luxo2.webp'),
      catalogImage('Frasqueira luxo3.webp'),
      catalogImage('Frasqueira luxo4.webp'),
      catalogImage('Frasqueira luxo5.webp'),
      catalogImage('Frasqueira luxo6.webp'),
    ],
  },
  {
    id: 'bolsa-max-termica-169',
    name: 'Bolsa Max térmica',
    category: ['bolsasTermicas', 'destaques'],
    price: 169,
    image: catalogImage('Bolsa Max térmica.webp'),
    gallery: [
      catalogImage('Bolsa Max térmica.webp'),
      catalogImage('Bolsa Max térmica2.webp'),
      catalogImage('Bolsa Max térmica3.webp'),
      catalogImage('Bolsa Max térmica4.webp'),
      catalogImage('Bolsa Max térmica5.webp'),
      catalogImage('Bolsa Max térmica6.webp'),
      catalogImage('Bolsa Max térmica7.webp'),
      catalogImage('Bolsa Max térmica8.webp'),
    ],
  },
];

export const PRODUCTS: Product[] = catalogEntries.map(createProduct);

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'look-alfaiataria',
    title: 'Rotina em movimento',
    subtitle: 'Com Bolsa clássica Térmica M',
    seasonNote: 'Bolsas térmicas',
    image: lookbookToteImg,
    productId: 'bolsa-classica-termica-m',
  },
  {
    id: 'look-verao',
    title: 'Organização prática',
    subtitle: 'Com Necessaire Maleta',
    seasonNote: 'Necessaires',
    image: lookbookWovenImg,
    productId: 'necessaire-maleta',
  },
  {
    id: 'look-noite',
    title: 'Espaço para levar mais',
    subtitle: 'Com Bolsa Max térmica',
    seasonNote: 'Bolsas térmicas',
    image: lookbookEveningImg,
    productId: 'bolsa-max-termica-169',
  },
  {
    id: 'look-trench',
    title: 'Praticidade no dia a dia',
    subtitle: 'Com Frasqueira luxo',
    seasonNote: 'Bolsas térmicas',
    image: lookbookCityImg,
    productId: 'frasqueira-luxo',
  },
];
