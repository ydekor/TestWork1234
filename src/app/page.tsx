'use client';

import { useProducts } from '@/store/useProducts';
import { useAuth } from '@/store/useAuth';
import { useEffect, useState } from 'react';
import { getProducts } from '@/services/products';
import { ProductCard } from '@/components/productCard/ProductCard';
import style from './Page.module.scss';
import { Loader } from '@/components/ui/Loader/Loader';
import { ErrorAlert } from '@/components/ui/errorAlert/ErrorAlert';

export default function HomePage() {
  const { products, setProducts } = useProducts();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getProducts()
      .then(setProducts)
      .catch(() => {
        setError('Failed to load items. Please try again later.');
      })
      .finally(() => setLoading(false));
  }, [setProducts]);

  return (
    <div>
      <h1 className={style.header}>Latest Products</h1>

      {loading && <Loader />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <div className={style.container}>
          {products.map((p) => (
            <ProductCard
              key={p.id}
              price={p.price}
              category={p.category}
              image={p.images[0] || p.thumbnail}
              title={p.title}
              showAddToCart={!!user}
            />
          ))}
        </div>
      )}
    </div>
  );
}
