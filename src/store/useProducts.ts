import { create } from 'zustand';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  images: string;
}

interface ProductsState {
  products: Product[];
  setProducts: (products: Product[]) => void;
}

export const useProducts = create<ProductsState>((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
}));
