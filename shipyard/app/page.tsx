import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">A little more considered</p>
          <h1>Good things for<br />the everyday.</h1>
          <p className="hero-copy">Useful, well-made essentials for wherever the day takes you. Thoughtfully picked, ready to go.</p>
          <a className="button button-dark" href="#catalog">Explore the collection <span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-note"><span>01 / 07</span><span>EVERYDAY GOODS, FOUND</span></div>
      </section>

      <section className="catalog" id="catalog">
        <div className="section-heading">
          <div><p className="eyebrow">The collection</p><h2>Picked for the long run.</h2></div>
          <span className="catalog-count">{products.length} OBJECTS <span aria-hidden="true">↘</span></span>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <footer className="site-footer"><span>SHIPYARD®</span><span>Made for wherever you’re headed.</span><span>© 2026</span></footer>
    </>
  );
}
