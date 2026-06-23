import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaSearch,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = 0;
  const wishlistCount = 0;

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="logo">
          📚 BookStore
        </Link>

        {/* Search */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search books..."
          />
          <button>
            <FaSearch />
          </button>
        </div>

        {/* Navigation */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/products">Books</NavLink>
          </li>

          <li>
            <NavLink to="/wishlist" className="icon-link">
              <FaHeart />
              <span className="badge">
                {wishlistCount}
              </span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/cart" className="icon-link">
              <FaShoppingCart />
              <span className="badge">
                {cartCount}
              </span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/profile" className="icon-link">
              <FaUserCircle />
            </NavLink>
          </li>

          <li>
            <NavLink to="/login" className="login-btn">
              Login
            </NavLink>
          </li>
        </ul>

        {/* Mobile Menu */}
        <div
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </header>
  );
}

export default Navbar;