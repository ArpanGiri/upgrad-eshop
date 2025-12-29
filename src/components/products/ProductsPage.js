import React from 'react';
import { Edit, Delete } from 'lucide-react';
import { useAppContext } from '../../common/AppContext';
import { API_BASE } from '../../common/constants';
import './ProductsPage.css';

function ProductsPage() {
  const { 
    products, categories, selectedCategory, setSelectedCategory,
    searchQuery, sortBy, setSortBy, setSelectedProduct, setCurrentPage,
    user, token, showNotification, fetchProducts
  } = useAppContext();

  const filteredProducts = products
    .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        const res = await fetch(`${API_BASE}/products/${id}`, {
          method: 'DELETE',
          headers: { 'x-auth-token': token }
        });
        if (res.ok) {
          showNotification(`Product ${name} deleted successfully`);
          fetchProducts();
        }
      } catch (err) {
        showNotification('Error deleting product', 'error');
      }
    }
  };

  return (
    <div className="products-page">
      <div className="categories-container">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`category-button ${selectedCategory === 'all' ? 'active' : ''}`}
        >
          ALL
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`category-button ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="sort-container">
        <div></div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="default">Sort by: Default</option>
          <option value="price-high">Price: High to Low</option>
          <option value="price-low">Price: Low to High</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img
              src={product.imageUrl || 'https://via.placeholder.com/300'}
              alt={product.name}
              className="product-image"
            />
            <div className="product-content">
              <div className="product-header">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-price">₹{product.price}</span>
              </div>
              <p className="product-description">{product.description}</p>
              <div className="product-actions">
                <button
                  onClick={() => {
                    setSelectedProduct(product);
                    setCurrentPage('productDetails');
                  }}
                  className="buy-button"
                >
                  BUY
                </button>
                {user?.roles?.includes('ADMIN') && (
                  <div className="admin-actions">
                    <button
                      onClick={() => {
                        setSelectedProduct(product);
                        setCurrentPage('modifyProduct');
                      }}
                      className="icon-button edit-button"
                    >
                      <Edit className="icon" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      className="icon-button delete-button"
                    >
                      <Delete className="icon" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;