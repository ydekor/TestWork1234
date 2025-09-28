import { api } from './api';

export async function getProducts(limit = 12) {
  const res = await api.get(`/products?limit=${limit}`);
  return res.data.products;
}
