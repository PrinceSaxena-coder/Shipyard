import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <main className="detail-page">
      <Link href="/" className="back-link"><span aria-hidden="true">←</span> Back to the collection</Link>
      <article className="detail-layout">
        <div className="detail-art" style={{ backgroundColor: product.accent }} aria-hidden="true">
          <span>{product.emoji}</span><span className="art-mark">SHIPYARD · GOODS FOR THE EVERYDAY</span>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category} · OBJECT {String(products.findIndex((item) => item.id === product.id) + 1).padStart(2, "0")}</p>
          <h1>{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <p className="detail-description">{product.description}</p>
          <p className="detail-price">${product.price}<span> USD</span></p>
          <div className="detail-rule" />
          <h2>Details</h2>
          <ul className="spec-list">{product.specs.map((spec) => <li key={spec}>{spec}<span aria-hidden="true">+</span></li>)}</ul>
          <Link className="button button-dark detail-cta" href="/">Continue exploring <span aria-hidden="true">↗</span></Link>
        </div>
      </article>
    </main>
  );
}
