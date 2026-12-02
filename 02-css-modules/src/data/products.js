const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    rating: { rate: 3.9, count: 120 },
    tag: 'Novo',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit T-Shirts',
    price: 22.3,
    rating: { rate: 4.1, count: 259 },
    tag: 'Promo',
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
  },
  {
    id: 3,
    title: 'Mens Cotton Jacket',
    price: 55.99,
    rating: { rate: 4.7, count: 500 },
    tag: 'Novo',
    image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg',
  },
  {
    id: 4,
    title: 'Mens Casual Slim Fit',
    price: 15.99,
    rating: { rate: 2.1, count: 430 },
    tag: 'Promo',
    image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg',
  },
  {
    id: 5,
    title: 'John Hardy Women Legends Naga Gold & Silver Dragon Station Chain Bracelet',
    price: 695.0,
    rating: { rate: 4.6, count: 400 },
    tag: 'Novo',
    image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg',
  },
  {
    id: 6,
    title: 'Solid Gold Petite Micropave',
    price: 168.0,
    rating: { rate: 3.9, count: 70 },
    tag: 'Promo',
    image: 'https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg',
  },
];

export async function fetchProducts() {
  const minDelay = new Promise((resolve) => setTimeout(resolve, 600));
  try {
    const [response] = await Promise.all([
      fetch('https://fakestoreapi.com/products?limit=6'),
      minDelay,
    ]);
    if (!response.ok) throw new Error('Falha ao buscar produtos');
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) return FALLBACK_PRODUCTS;

    return data.slice(0, 6).map((item, index) => ({
      id: item.id,
      title: item.title,
      price: Number(item.price) || 0,
      rating: {
        rate: item.rating?.rate ?? 4.5,
        count: item.rating?.count ?? 0,
      },
      tag: index % 2 === 0 ? 'Novo' : 'Promo',
      image: item.image,
    }));
  } catch {
    await minDelay;
    return FALLBACK_PRODUCTS;
  }
}

export function formatPrice(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
