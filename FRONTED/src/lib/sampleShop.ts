// src/lib/sampleShop.ts
// Centralized mapping between ginkvora.com product slugs and published samples on shop.ginkvora.com.
// When a new sample is published on shop.ginkvora.com, add one entry here to automatically show
// the "Order Sample Online" button next to Download COA on the corresponding main-site product page.

export const SAMPLE_SHOP_URL = 'https://shop.ginkvora.com/';

export interface SampleShopEntry {
  url: string;
}

export const SAMPLE_SHOP_PRODUCTS: Record<string, SampleShopEntry> = {
  'alpha-bisabolol': {
    url: 'https://shop.ginkvora.com/product/alpha-bisabolol-sample-100g/',
  },
  'dipotassium-glycyrrhizinate': {
    url: 'https://shop.ginkvora.com/product/dipotassium-glycyrrhizinate-sample-100g/',
  },
  'egcg-epigallocatechin-gallate': {
    url: 'https://shop.ginkvora.com/product/egcg-sample-100g/',
  },
  'fullerene-c60': {
    url: 'https://shop.ginkvora.com/product/fullerene-c60-sample-1g-99/',
  },
  'galactoarabinan': {
    url: 'https://shop.ginkvora.com/product/galactoarabinan-sample-100g/',
  },
  'glabridin': {
    url: 'https://shop.ginkvora.com/product/glabridin-sample-1g/',
  },
  'green-lipped-mussel-powder': {
    url: 'https://shop.ginkvora.com/product/green-lipped-mussel-sample-100g/',
  },
  'liposomal-pqq-30-50': {
    url: 'https://shop.ginkvora.com/product/liposomal-pqq-sample-100g-30/',
  },
  'liposomal-r-alpha-lipoic-acid-50-70': {
    url: 'https://shop.ginkvora.com/product/liposomal-r-alpha-lipoic-acid-sample-100g-50/',
  },
  'luteolin': {
    url: 'https://shop.ginkvora.com/product/luteolin-sample-100g/',
  },
  'lycopene-bulk-raw-material': {
    url: 'https://shop.ginkvora.com/product/lycopene-sample-100g/',
  },
  'nmn-nicotinamide-mononucleotide': {
    url: 'https://shop.ginkvora.com/product/nmn-sample-100g/',
  },
  'pdrn': {
    url: 'https://shop.ginkvora.com/product/pdrn-sample-1g/',
  },
  'proxylane': {
    url: 'https://shop.ginkvora.com/product/proxylane-htp-sample-100g/',
  },
  'quercetin': {
    url: 'https://shop.ginkvora.com/product/quercetin-95-sample-100g/',
  },
  'snap-8-acetyl-octapeptide-3': {
    url: 'https://shop.ginkvora.com/product/snap-8-sample-1g/',
  },
};

export function getSampleShopProduct(slug?: string | null): SampleShopEntry | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return SAMPLE_SHOP_PRODUCTS[normalized] ?? null;
}

export function getSampleStoreLabel(lang: string = 'en'): string {
  switch (lang) {
    case 'es':
      return 'Tienda de Muestras';
    case 'ru':
      return 'Магазин образцов';
    case 'ar':
      return 'متجر العينات';
    default:
      return 'Sample Store';
  }
}

export function getOrderSampleLabel(lang: string = 'en'): string {
  switch (lang) {
    case 'es':
      return 'Pedir Muestra Online';
    case 'ru':
      return 'Заказать образец онлайн';
    case 'ar':
      return 'اطلب عينة أونلاين';
    default:
      return 'Order Sample Online';
  }
}
