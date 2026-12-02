const FALLBACK_PRODUCTS = [
  {
    id: 99,
    title: 'Amazon Echo Plus',
    price: 99.99,
    rating: { rate: 4.99, count: 120 },
    tag: 'Promo',
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp',
  },
  {
    id: 80,
    title: 'Huawei Matebook X Pro',
    price: 1399.99,
    rating: { rate: 4.98, count: 86 },
    tag: 'Promo',
    image: 'https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp',
  },
  {
    id: 95,
    title: 'Rolex Cellini Date Black Dial',
    price: 8999.99,
    rating: { rate: 4.97, count: 64 },
    tag: 'Novo',
    image: 'https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/thumbnail.webp',
  },
  {
    id: 121,
    title: 'iPhone 5s',
    price: 199.99,
    rating: { rate: 4.8, count: 95 },
    tag: 'Promo',
    image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp',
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

const PT_CATEGORY_MAP = {
  perfume: 'fragrances',
  perfumes: 'fragrances',
  fragrancia: 'fragrances',
  maquiagem: 'beauty',
  beleza: 'beauty',
  celular: 'smartphones',
  celulares: 'smartphones',
  smartphone: 'smartphones',
  notebook: 'laptops',
  notebooks: 'laptops',
  relogio: 'mens-watches',
  relogios: 'mens-watches',
  oculos: 'sunglasses',
  moveis: 'furniture',
  joias: 'womens-jewellery',
  joia: 'womens-jewellery',
};

const PT_TERM_MAP = {
  telefone: 'phone',
  sapato: 'shoe',
  sapatos: 'shoe',
  tenis: 'sneaker',
  camisa: 'shirt',
  camiseta: 'shirt',
  vestido: 'dress',
  bolsa: 'bag',
  mochila: 'bag',
  batom: 'lipstick',
  fone: 'airpods',
  fones: 'airpods',
  cadeira: 'chair',
  sofa: 'sofa',
  mesa: 'table',
  tablet: 'ipad',
  moto: 'motorcycle',
  carro: 'car',
};

function normalizeTerm(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function mapApiProduct(item) {
  return {
    id: item.id,
    title: item.title,
    price: Number(item.price) || 0,
    rating: {
      rate: Number(item.rating) || 4.5,
      count: Array.isArray(item.reviews) ? item.reviews.length : item.stock || 0,
    },
    tag: Number(item.discountPercentage) >= 10 ? 'Promo' : 'Novo',
    image: item.thumbnail || (Array.isArray(item.images) ? item.images[0] : ''),
  };
}

export async function fetchProducts(query = '') {
  const trimmed = query.trim();
  const normalized = normalizeTerm(trimmed);
  const minDelay = new Promise((resolve) => setTimeout(resolve, 450));

  let url = 'https://dummyjson.com/products?limit=24&sortBy=rating&order=desc';
  let isHomeDefault = true;

  if (normalized) {
    isHomeDefault = false;
    if (PT_CATEGORY_MAP[normalized]) {
      url = `https://dummyjson.com/products/category/${PT_CATEGORY_MAP[normalized]}?limit=12`;
    } else {
      const translated = PT_TERM_MAP[normalized] || trimmed;
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(translated)}&limit=12`;
    }
  }

  try {
    const [response] = await Promise.all([fetch(url), minDelay]);
    if (!response.ok) throw new Error('Falha ao buscar produtos');
    const data = await response.json();
    let list = Array.isArray(data?.products) ? data.products : [];

    if (isHomeDefault) {
      list = list.filter((item) => item.category !== 'groceries').slice(0, 6);
    }

    return list.map(mapApiProduct);
  } catch {
    await minDelay;
    if (normalized) {
      return FALLBACK_PRODUCTS.filter((p) => normalizeTerm(p.title).includes(normalized));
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
