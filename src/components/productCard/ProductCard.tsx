import style from './ProductCard.module.scss';
import Image from 'next/image';

interface Props {
  price: number;
  category: string;
  image: string;
  title: string;
  showAddToCart: boolean;
}

export const ProductCard = ({ price, category, image, title, showAddToCart = false }: Props) => {
  return (
    <div className={style.card}>
      <div className={style.imageWrapper}>
        <Image src={image} alt={title} className={style.image} fill />
      </div>
      <div className={style.overlay} aria-hidden={!showAddToCart}>
        {showAddToCart && (
          <button
            type="button"
            className={style.addButton}
            aria-label={`Add ${title} to cart`}
            onClick={() => console.log('add to cart')}
          >
            Add to cart
          </button>
        )}
      </div>
      <div className={style.info}>
        <div className={style.title}>{title}</div>
        <div className={style.category}>{category}</div>
        <div className={style.price}>${price.toFixed(2)}</div>
      </div>
    </div>
  );
};
