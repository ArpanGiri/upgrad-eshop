import React from 'react';
import { useAppContext } from '../../common/AppContext';
import './ProductDetailsPage.css';

function ProductDetailsPage() {
  const { selectedProduct, quantity, setQuantity, setCurrentPage, setOrderStep } = useAppContext();

  if (!selectedProduct) return null;

  return (
    <div className="product-details-page">
      <div className="product-details-card">
        <div className="product-details-grid">
          <img
            src={selectedProduct.imageUrl || 'https://via.placeholder.com/400'}
            alt={selectedProduct.name}
            className="product-details-image"
          />
          <div className="product-details-info">
            <h1 className="product-details-title">{selectedProduct.name}</h1>
            <p className="product-details-text">Available Quantity: {selectedProduct.availableItems}</p>
            <p className="product-details-text">Category: {selectedProduct.category}</p>
            <p className="product-details-description">{selectedProduct.description}</p>
            <p className="product-details-price">₹{selectedProduct.price}</p>
            <div className="quantity-container">
              <label className="quantity-label">Enter Quantity:</label>
              <input
                type="number"
                min="1"
                max={selectedProduct.availableItems}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="quantity-input"
              />
            </div>
            <button
              onClick={() => {
                setOrderStep(0);
                setCurrentPage('createOrder');
              }}
              className="place-order-button"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;