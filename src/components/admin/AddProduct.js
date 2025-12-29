import React, { useState } from 'react';
import { useAppContext } from '../../common/AppContext';
import { API_BASE } from '../../common/constants';
import './AdminProduct.css';

function AddProduct() {
  const { token, showNotification, setCurrentPage, fetchProducts } = useAppContext();
  const [formData, setFormData] = useState({
    name: '', category: '', price: '', description: '', manufacturer: '', availableItems: '', imageUrl: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          availableItems: parseInt(formData.availableItems)
        })
      });
      if (res.ok) {
        showNotification(`Product ${formData.name} added successfully`);
        fetchProducts();
        setCurrentPage('products');
      }
    } catch (err) {
      showNotification('Error adding product', 'error');
    }
  };

  return (
    <div className="admin-product-page">
      <div className="admin-product-card">
        <h2 className="admin-product-title">Add Product</h2>
        <form onSubmit={handleSubmit} className="admin-product-form">
          <input
            type="text"
            placeholder="Product Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="Category *"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="Manufacturer *"
            value={formData.manufacturer}
            onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="number"
            placeholder="Available Items *"
            value={formData.availableItems}
            onChange={(e) => setFormData({ ...formData, availableItems: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price *"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="url"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            className="form-input"
          />
          <textarea
            placeholder="Product Description *"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            rows="4"
            className="form-textarea"
          />
          <button type="submit" className="submit-button">
            SAVE PRODUCT
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;