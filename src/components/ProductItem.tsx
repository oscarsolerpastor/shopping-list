import type { Product } from '../types';

interface ProductItemProps {
  product: Product;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ProductItem({ product, onToggle, onDelete }: ProductItemProps) {
  return (
    <li className={`product-item ${product.purchased ? 'purchased' : ''}`}>
      <label className="product-label">
        <input
          type="checkbox"
          checked={product.purchased}
          onChange={() => onToggle(product.id)}
          aria-label={`Marcar ${product.name} como ${product.purchased ? 'no comprado' : 'comprado'}`}
        />
        <span className="product-name">{product.name}</span>
      </label>
      <button
        type="button"
        onClick={() => onDelete(product.id)}
        className="delete-btn"
        aria-label={`Eliminar ${product.name}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </li>
  );
}