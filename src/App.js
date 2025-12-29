import React, { useState, useEffect } from 'react';
import { AppContext } from './common/AppContext';
import { API_BASE } from './common/constants';
import Notification from './common/Notification';
import NavigationBar from './components/navbar/NavigationBar';
import Login from './components/login/Login';
import Signup from './components/signup/Signup';
import ProductsPage from './components/products/ProductsPage';
import ProductDetailsPage from './components/product-details/ProductDetailsPage';
import CreateOrderPage from './components/orders/CreateOrderPage';
import AddProduct from './components/admin/AddProduct';
import ModifyProduct from './components/admin/ModifyProduct';
import './App.css';

function App() {
  // State management
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [currentPage, setCurrentPage] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [orderStep, setOrderStep] = useState(0);
  const [notification, setNotification] = useState(null);

  // Load user data from sessionStorage on component mount
  useEffect(() => {
    const savedToken = sessionStorage.getItem('token');
    const savedUser = sessionStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Fetch products and categories when user logs in
  useEffect(() => {
    if (token) {
      fetchProducts();
      fetchCategories();
    }
  }, [token]);

  /**
   * Fetch all products from API
   */
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE}/products`, {
        headers: { 'x-auth-token': token }
      });
      
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error('Failed to fetch products');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  /**
   * Fetch all product categories from API
   */
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/products/categories`, {
        headers: { 'x-auth-token': token }
      });
      
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      } else {
        console.error('Failed to fetch categories');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  /**
   * Fetch all addresses for the logged-in user
   */
  const fetchAddresses = async () => {
    try {
      const response = await fetch(`${API_BASE}/addresses`, {
        headers: { 'x-auth-token': token }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAddresses(data);
      } else {
        console.error('Failed to fetch addresses');
      }
    } catch (error) {
      console.error('Error fetching addresses:', error);
    }
  };

  /**
   * Show notification message to user
   * @param {string} message - Message to display
   * @param {string} type - Type of notification ('success' or 'error')
   */
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  /**
   * Login user with email and password
   * According to API docs: token is returned in x-auth-token header
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {boolean} - Success status
   */
  const login = async (email, password) => {
    try {
      console.log('Attempting login with:', email);
      
      const response = await fetch(`${API_BASE}/auth/signin`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          username: email, 
          password: password 
        })
      });
      
      console.log('Response status:', response.status);
      console.log('Response headers:', [...response.headers.entries()]);
      
      if (response.ok) {
        // Get token from x-auth-token header (as per API documentation)
        const authToken = response.headers.get('x-auth-token');
        
        console.log('Auth token from header:', authToken);
        
        if (!authToken) {
          console.error('Token not found in response headers');
          showNotification('Authentication failed: Token not received', 'error');
          return false;
        }
        
        // Get user data from response body
        const userData = await response.json();
        console.log('User data:', userData);
        
        // Save to state and sessionStorage
        setToken(authToken);
        setUser(userData);
        sessionStorage.setItem('token', authToken);
        sessionStorage.setItem('user', JSON.stringify(userData));
        
        // Redirect to products page
        setCurrentPage('products');
        showNotification('Logged in successfully!');
        return true;
      } else {
        // Handle error response
        let errorMessage = 'Login failed. Please check your credentials.';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If response is not JSON, use default message
        }
        
        console.error('Login failed with status:', response.status);
        showNotification(errorMessage, 'error');
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      showNotification('Network error. Please check your connection and try again.', 'error');
      return false;
    }
  };

  /**
   * Register new user
   * @param {object} formData - User registration data
   * @returns {boolean} - Success status
   */
  const signup = async (formData) => {
    try {
      console.log('Attempting signup with:', formData);
      
      const response = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          contactNumber: formData.contactNumber
        })
      });
      
      console.log('Signup response status:', response.status);
      
      if (response.ok) {
        showNotification('Account created successfully! Please login.');
        setCurrentPage('login');
        return true;
      } else {
        let errorMessage = 'Signup failed. Email may already exist.';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If response is not JSON, use default message
        }
        
        console.error('Signup failed:', errorMessage);
        showNotification(errorMessage, 'error');
        return false;
      }
    } catch (error) {
      console.error('Signup error:', error);
      showNotification('Signup error. Please try again.', 'error');
      return false;
    }
  };

  /**
   * Logout user and clear session
   */
  const logout = () => {
    setUser(null);
    setToken(null);
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setCurrentPage('login');
    setSelectedProduct(null);
    setSelectedAddress(null);
    setOrderStep(0);
    showNotification('Logged out successfully!');
  };

  // Context value to be provided to all child components
  const contextValue = {
    // State
    user,
    token,
    currentPage,
    products,
    categories,
    selectedCategory,
    searchQuery,
    sortBy,
    selectedProduct,
    quantity,
    addresses,
    selectedAddress,
    orderStep,
    
    // Setters
    setCurrentPage,
    setProducts,
    setSelectedCategory,
    setSearchQuery,
    setSortBy,
    setSelectedProduct,
    setQuantity,
    setAddresses,
    setSelectedAddress,
    setOrderStep,
    
    // Functions
    login,
    signup,
    logout,
    showNotification,
    fetchProducts,
    fetchCategories,
    fetchAddresses
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="app">
        {/* Notification Component */}
        {notification && (
          <Notification 
            message={notification.message} 
            type={notification.type} 
          />
        )}
        
        {/* Navigation Bar */}
        <NavigationBar />
        
        {/* Main Content */}
        <main className="main-content">
          {!token ? (
            // Unauthenticated Routes
            <>
              {currentPage === 'signup' ? <Signup /> : <Login />}
            </>
          ) : (
            // Authenticated Routes
            <>
              {currentPage === 'products' && <ProductsPage />}
              {currentPage === 'productDetails' && <ProductDetailsPage />}
              {currentPage === 'createOrder' && <CreateOrderPage />}
              {currentPage === 'addProduct' && <AddProduct />}
              {currentPage === 'modifyProduct' && <ModifyProduct />}
            </>
          )}
        </main>
      </div>
    </AppContext.Provider>
  );
}

export default App;