import { Link } from "react-router-dom";
import {
  FaBook,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

import heroBanner from "../assets/hero-banner.jpg";
import BookCard from "../components/BookCard";

function Home() {
  // Temporary featured books
  const featuredBooks = [
    {
      _id: "1",
      title: "Atomic Habits",
      author: "James Clear",
      price: 2500,
      rating: 5,
      image:
        "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
    },
    {
      _id: "2",
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      price: 2200,
      rating: 5,
      image:
        "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg",
    },
    {
      _id: "3",
      title: "The Psychology of Money",
      author: "Morgan Housel",
      price: 2800,
      rating: 5,
      image:
        "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
    },
    {
      _id: "4",
      title: "Deep Work",
      author: "Cal Newport",
      price: 2400,
      rating: 5,
      image:
        "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg",
    },
  ];

  const addToCart = (book) => {
    console.log("Added To Cart", book);
  };

  const addToWishlist = (book) => {
    console.log("Added To Wishlist", book);
  };

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Discover Your Next
            Favorite Book
          </h1>

          <p>
            Explore thousands of books from
            different categories and improve
            your knowledge every day.
          </p>

          <div className="hero-buttons">
            <Link
              to="/products"
              className="shop-btn"
            >
              Shop Now
            </Link>

            <Link
              to="/products"
              className="explore-btn"
            >
              Explore Books
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={heroBanner}
            alt="Books Banner"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <FaBook />
          <h3>1000+ Books</h3>
          <p>
            Huge collection of books.
          </p>
        </div>

        <div className="feature-card">
          <FaTruck />
          <h3>Fast Delivery</h3>
          <p>
            Island-wide delivery service.
          </p>
        </div>

        <div className="feature-card">
          <FaShieldAlt />
          <h3>Secure Payment</h3>
          <p>
            Safe and trusted checkout.
          </p>
        </div>

        <div className="feature-card">
          <FaHeadset />
          <h3>24/7 Support</h3>
          <p>
            Customer support anytime.
          </p>
        </div>
      </section>

      {/* Featured Books */}
      <section className="featured-section">
        <h2>Featured Books</h2>

        <div className="products-grid">
          {featuredBooks.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Browse Categories</h2>

        <div className="category-grid">

          <div className="category-card">
            Programming
          </div>

          <div className="category-card">
            Business
          </div>

          <div className="category-card">
            Education
          </div>

          <div className="category-card">
            Science
          </div>

          <div className="category-card">
            Novels
          </div>

          <div className="category-card">
            Technology
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;