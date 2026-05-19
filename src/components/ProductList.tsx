import type { Product } from '../types';
import { ProductItem } from './ProductItem';

interface ProductListProps {
  products: Product[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ProductList({ products, onToggle, onDelete }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="empty-state" role="status">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <p>Tu lista está vacía</p>
        <span>Añade productos para comenzar</span>
      </div>
    );
  }

  return (
    <section aria-label="Lista de la compra">
      <h2 className="sr-only">Productos en tu lista</h2>
      <ul className="product-list">
        {products.map((product, index) => (
          <ProductItem
            key={product.id}
            product={product}
            onToggle={onToggle}
            onDelete={onDelete}
            index={index}
          />
        ))}
      </ul>
    </section>
  );
}
