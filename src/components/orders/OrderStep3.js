import React from 'react';
import { useAppContext } from '../../common/AppContext';
import { API_BASE } from '../../common/constants';
import './OrderStep3.css';

function OrderStep3() {
  const { selectedProduct, quantity, selectedAddress, setOrderStep, token, showNotification, setCurrentPage } = useAppContext();

  const handlePlaceOrder = async () => {
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({
          quantity,
          product: selectedProduct.id,
          address: selectedAddress.id
        })
      });
      if (res.ok) {
        showNotification('Order placed successfully!');
        setCurrentPage('products');
      }
    } catch (err) {
      showNotification('Error placing order', 'error');
    }
  };

  return (
    <div className="order-step-card">
      <h2 className="order-step-title">Confirm Order</h2>
      
      <div className="order-section">
        <h3 className="order-section-title">Product Details</h3>
        <div className="order-product-display">
          <img
            src={selectedProduct.imageUrl || 'https://via.placeholder.com/150'}
            alt={selectedProduct.name}
            className="order-confirm-image"
          />
          <div className="order-product-info">
            <h4>{selectedProduct.name}</h4>
            <p>Quantity: {quantity}</p>
            <p className="order-product-price">₹{selectedProduct.price * quantity}</p>
          </div>
        </div>
      </div>

      <div className="order-section">
        <h3 className="order-section-title">Delivery Address</h3>
        <div className="address-display">
          <p className="address-name">{selectedAddress.name}</p>
          <p>{selectedAddress.street}</p>
          <p>{selectedAddress.city}, {selectedAddress.state} - {selectedAddress.zipcode}</p>
          <p>Contact: {selectedAddress.contactNumber}</p>
        </div>
      </div>

      <div className="order-buttons">
        <button
          onClick={() => setOrderStep(1)}
          className="order-button order-button-secondary"
        >
          BACK
        </button>
        <button
          onClick={handlePlaceOrder}
          className="order-button order-button-primary"
        >
          PLACE ORDER
        </button>
      </div>
    </div>
  );
}

export default OrderStep3;