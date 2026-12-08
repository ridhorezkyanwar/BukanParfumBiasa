/**
 * Product helpers kept separate from the React component so they can be
 * unit-tested with Node's built-in test runner (no extra dependencies).
 */

export const DEMO_PRODUCTS = [
  {
    id: "demo-amber",
    name: "Amber Night (Contoh)",
    description: "Contoh aroma warm dengan karakter amber dan kayu.",
    price: 149000,
    category: "Warm & Woody",
    image: null,
    featured: true,
  },
  {
    id: "demo-citrus",
    name: "Citrus Morning (Contoh)",
    description: "Contoh aroma segar untuk menemani rutinitas sehari-hari.",
    price: 129000,
    category: "Fresh & Citrus",
    image: null,
    featured: false,
  },
  {
    id: "demo-floral",
    name: "Soft Bloom (Contoh)",
    description: "Contoh aroma floral dengan karakter lembut.",
    price: 139000,
    category: "Floral",
    image: null,
    featured: false,
  },
];

export function mapContentfulProduct(item) {
  const fields = item?.fields ?? {};
  return {
    id: item?.sys?.id,
    name: fields.name,
    description: fields.description,
    price: fields.price,
    category: fields.category,
    image: fields.image?.fields?.file?.url,
    featured: fields.featured,
  };
}

/**
 * Returns mapped Contentful entries, or the clearly labelled demo catalogue
 * when the CMS is not configured or returns no entries.
 */
export function resolveProducts(items) {
  if (!Array.isArray(items) || items.length === 0) return DEMO_PRODUCTS;
  return items.map(mapContentfulProduct);
}
