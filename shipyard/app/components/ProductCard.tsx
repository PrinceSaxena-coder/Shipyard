import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-art" style={{ backgroundColor: product.accent }} aria-hidden="true">
        <span>{product.emoji}</span>
        <span className="art-mark">SHIPYARD · GOODS FOR THE EVERYDAY</span>
      </div>
      <div className="product-card-copy">
        <div>
          <p className="eyebrow">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <span className="price">${product.price}</span>
      </div>
      <p className="product-tagline">{product.tagline}</p>
    </Link>
  );
}
