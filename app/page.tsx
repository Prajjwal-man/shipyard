import ProductCard from "./components/Products";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main className="container">
      <header className="hero">
        <h1>ShipYard</h1>
        <p>Dependable coastal gear built for the water and the dock.</p>
      </header>

      <section className="product-grid" aria-label="Product catalog">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}