import { PRODUCTS } from '../data/products';

export const normalizeProduct = (item, index = 0) => ({
  ...PRODUCTS[index % PRODUCTS.length],
  ...item,
  id: Number(item.id) || index + 1,
  title: item.name || item.title || PRODUCTS[index % PRODUCTS.length].title,
  image: item.img || item.image || PRODUCTS[index % PRODUCTS.length].image,
  price: Number(item.price) || 650,
});

// The exam API can still be used for CRUD, while the catalog always keeps the
// complete 100-item local collection and remains usable without internet.
export const fetchProducts = async () => PRODUCTS;
