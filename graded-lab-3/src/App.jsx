import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // State
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products when the component loads
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products.");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // Search/filter products
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Loading state
  if (loading) {
    return (
      <div className="app">
        <h1>Product Catalogue</h1>
        <p className="message">Loading products...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="app">
        <h1>Product Catalogue</h1>
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Product Catalogue</h1>

      <p className="subtitle">
        Search our products below
      </p>

      {/* Search input */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {searchQuery && (
          <button onClick={() => setSearchQuery("")}>
            Clear
          </button>
        )}
      </div>

      {/* No results message */}
      {filteredProducts.length === 0 ? (
        <p className="message">
          No products found.
        </p>
      ) : (
        <div className="product-list">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
              />

              <div className="product-info">
                <h2>{product.title}</h2>

                <p className="category">
                  {product.category}
                </p>

                <p className="price">
                  R{product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;