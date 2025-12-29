import React from 'react';
import { useAppContext } from '../../common/AppContext';

function OrderStep1() {
  const { selectedProduct, quantity, setOrderStep } = useAppContext();

  return (
    <div className="order-step-card">
      <h2 className="order-step-title">Order Details</h2>
      <div className="order-product-display">
        <img
          src={selectedProduct.imageUrl || 'https://via.placeholder.com/200'}
          alt={selectedProduct.name}
          className="order-product-image"
        />
        <div className="order-product-info">
          <h3>{selectedProduct.name}</h3>
          <p>Quantity: {quantity}</p>
          <p>Category: {selectedProduct.category}</p>
          <p className="order-product-price">₹{selectedProduct.price * quantity}</p>
        </div>
      </div>
      <button
        onClick={() => setOrderStep(1)}
        className="order-button order-button-primary"
      >
        NEXT
      </button>
    </div>
  );
}

export default OrderStep1;