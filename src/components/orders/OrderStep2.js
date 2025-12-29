import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../common/AppContext';
import { API_BASE } from '../../common/constants';
import './OrderStep2.css';

function OrderStep2() {
  const { addresses, selectedAddress, setSelectedAddress, setOrderStep, token, showNotification, fetchAddresses } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', contactNumber: '', city: '', landmark: '', street: '', state: '', zipcode: ''
  });

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/addresses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        showNotification('Address added successfully');
        fetchAddresses();
        setShowForm(false);
        setFormData({ name: '', contactNumber: '', city: '', landmark: '', street: '', state: '', zipcode: '' });
      }
    } catch (err) {
      showNotification('Error adding address', 'error');
    }
  };

  const handleNext = () => {
    if (!selectedAddress) {
      showNotification('Please select address!', 'error');
    } else {
      setOrderStep(2);
    }
  };

  return (
    <div className="order-step-card">
      <h2 className="order-step-title">Select Address</h2>
      
      {!showForm ? (
        <>
          <select
            value={selectedAddress?.id || ''}
            onChange={(e) => setSelectedAddress(addresses.find(a => a.id === e.target.value))}
            className="address-select"
          >
            <option value="">Select Address</option>
            {addresses.map(addr => (
              <option key={addr.id} value={addr.id}>
                {addr.name} - {addr.street}, {addr.city}, {addr.state}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowForm(true)}
            className="add-address-link"
          >
            Add New Address
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="address-form">
          <input
            type="text"
            placeholder="Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="tel"
            placeholder="Contact Number *"
            value={formData.contactNumber}
            onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="Street *"
            value={formData.street}
            onChange={(e) => setFormData({ ...formData, street: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="City *"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="State *"
            value={formData.state}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            required
            className="form-input"
          />
          <input
            type="text"
            placeholder="Landmark"
            value={formData.landmark}
            onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
            className="form-input"
          />
          <input
            type="text"
            placeholder="Zip Code *"
            value={formData.zipcode}
            onChange={(e) => setFormData({ ...formData, zipcode: e.target.value })}
            required
            className="form-input"
          />
          <div className="order-buttons">
            <button type="submit" className="order-button order-button-primary">
              SAVE ADDRESS
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="order-button order-button-secondary"
            >
              CANCEL
            </button>
          </div>
        </form>
      )}
      
      <div className="order-buttons" style={{ marginTop: '1.5rem' }}>
        <button
          onClick={() => setOrderStep(0)}
          className="order-button order-button-secondary"
        >
          BACK
        </button>
        <button
          onClick={handleNext}
          className="order-button order-button-primary"
        >
          NEXT
        </button>
      </div>
    </div>
  );
}

export default OrderStep2;