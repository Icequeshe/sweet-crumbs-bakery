import products from '../data/products';
import ProductCard from './ProductCard';

function ProductList({ onAddToCart }) {
  return (
    <section className="products-section" id="products">

      <div className="section-heading">
        <p>OUR COLLECTION</p>
        <h2>Fresh From Our Oven</h2>
        <span>
          A little something sweet for every occasion.
        </span>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

    </section>
  );
}

export default ProductList;
