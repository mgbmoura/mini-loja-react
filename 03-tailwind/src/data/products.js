const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    price: 9.99,
    rating: { rate: 4.9, count: 120 },
    tag: 'Novo',
    image: 'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    price: 19.99,
    rating: { rate: 4.5, count: 86 },
    tag: 'Promo',
    image: 'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp',
  },
  {
    id: 3,
    title: 'Powder Canister',
    price: 14.99,
    rating: { rate: 4.6, count: 64 },
    tag: 'Novo',
    image: 'https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp',
  },
  {
    id: 4,
    title: 'Red Lipstick',
    price: 12.99,
    rating: { rate: 4.4, count: 95 },
    tag: 'Promo',
    image: 'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp',
  },
  {
    id: 5,
    title: 'Calvin Klein CK One',
    price: 49.99,
    rating: { rate: 4.8, count: 142 },
    tag: 'Novo',
    image: 'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
  },
  {
    id: 6,
    title: 'Chanel Coco Noir Eau De',
    price: 129.99,
    rating: { rate: 4.7, count: 78 },
    tag: 'Promo',
    image: 'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp',
  },
];

export async function fetchProducts(query = '') {
  const trimmed = query.trim();
  const url = trimmed
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmed)}&limit=12`
    : 'https://dummyjson.com/products?limit=6';

  const minDelay = new Promise((resolve) => setTimeout(resolve, 450));
  try {
    const [response] = await Promise.all([fetch(url), minDelay]);
    if (!response.ok) throw new Error('Falha ao buscar produtos');
    const data = await response.json();
    const list = Array.isArray(data?.products) ? data.products : [];

    return list.map((item) => ({
      id: item.id,
      title: item.title,
      price: Number(item.price) || 0,
      rating: {
        rate: Number(item.rating) || 4.5,
        count: Array.isArray(item.reviews) ? item.reviews.length : item.stock || 0,
      },
      tag: Number(item.discountPercentage) >= 10 ? 'Promo' : 'Novo',
      image: item.thumbnail || (Array.isArray(item.images) ? item.images[0] : ''),
    }));
  } catch {
    await minDelay;
    if (trimmed) {
      const term = trimmed.toLowerCase();
      return FALLBACK_PRODUCTS.filter((p) => p.title.toLowerCase().includes(term));
    }
    return FALLBACK_PRODUCTS;
  }
}

export function formatPrice(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
