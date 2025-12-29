import React, { useState } from 'react';
import { useAppContext } from '../../common/AppContext';
import './Signup.css';

function Signup() {
  const { signup, setCurrentPage } = useAppContext();
  const [formData, setFormData] = useState({
    firstName: '', 
    lastName: '', 
    email: '', 
    password: '', 
    confirmPassword: '', 
    contactNumber: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (!/^\d{10}$/.test(formData.contactNumber)) {
      newErrors.contactNumber = 'Contact number must be 10 digits';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      await signup(formData);
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="First Name *"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            className="form-input"
            disabled={isLoading}
          />
          {errors.firstName && <p className="error-text">{errors.firstName}</p>}
          
          <input
            type="text"
            placeholder="Last Name *"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            className="form-input"
            disabled={isLoading}
          />
          {errors.lastName && <p className="error-text">{errors.lastName}</p>}
          
          <input
            type="email"
            placeholder="Email Address *"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="form-input"
            disabled={isLoading}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
          
          <input
            type="password"
            placeholder="Password *"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="form-input"
            disabled={isLoading}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
          
          <input
            type="password"
            placeholder="Confirm Password *"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            className="form-input"
            disabled={isLoading}
          />
          {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
          
          <input
            type="tel"
            placeholder="Contact Number *"
            value={formData.contactNumber}
            onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
            className="form-input"
            style={{ marginBottom: '1.5rem' }}
            disabled={isLoading}
          />
          {errors.contactNumber && <p className="error-text" style={{ marginTop: '-1.25rem', marginBottom: '0.75rem' }}>{errors.contactNumber}</p>}
          
          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'SIGNING UP...' : 'SIGN UP'}
          </button>
          <p className="auth-link-text">
            Already have an account?{' '}
            <span onClick={() => !isLoading && setCurrentPage('login')} className="auth-link">
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;