import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Star } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      })
  }, [])

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container">
      <header className="page-header">
        <h1><ShoppingBag size={28} /> Product Catalog</h1>
        <p className="subtitle">Browse our full product collection from the store</p>
      </header>

      <div className="products-toolbar">
        <div className="search-wrapper">
          <Search size={16} className="search-icon" />
          <input
            className="search-input"
            type="text"
            placeholder="Search products by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="products-count">{filteredProducts.length} products</span>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <Link to={`/products/${product.id}`} key={product.id} className="product-card">
            <div className="product-card-image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-card-body">
              <span className="product-category">{product.category}</span>
              <h3 className="product-card-title">{product.title}</h3>
              <div className="product-card-footer">
                <span className="product-card-price">${product.price.toFixed(2)}</span>
                {product.rating && (
                  <span className="product-card-rating">
                    <Star size={14} /> {product.rating.rate}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="empty-state">
          <Search size={40} />
          <p>No products found matching "{search}"</p>
        </div>
      )}
    </div>
  )
}

export default Products
