import React from 'react';
import { ShoppingCart, Search } from 'lucide-react';
import { useAppContext } from '../../common/AppContext';
import './NavigationBar.css';

function NavigationBar() {
  const { user, token, currentPage, setCurrentPage, searchQuery, setSearchQuery, logout } = useAppContext();

  return (
    <div className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <div className="navbar-logo" onClick={() => token && setCurrentPage('products')}>
            <ShoppingCart className="w-6 h-6" />
            <span className="navbar-title">upGrad Eshop</span>
          </div>
        </div>

        {token && (
          <div className="navbar-search">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <Search className="search-icon" />
            </div>
          </div>
        )}

        <div className="navbar-right">
          {!token ? (
            <>
              <button onClick={() => setCurrentPage('login')} className="nav-button">
                Login
              </button>
              <button onClick={() => setCurrentPage('signup')} className="nav-button">
                Sign Up
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setCurrentPage('products')} className="nav-button">
                Home
              </button>
              {user?.roles?.includes('ADMIN') && (
                <button onClick={() => setCurrentPage('addProduct')} className="nav-button">
                  Add Product
                </button>
              )}
              <button onClick={logout} className="nav-button logout-button">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default NavigationBar;