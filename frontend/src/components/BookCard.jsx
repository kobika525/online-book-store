import { Link } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

function BookCard({ book, addToCart, addToWishlist }) {
  return (
    <div className="book-card">

      {/* Book Image */}
      <div className="book-image">
        <img
          src={book.image}
          alt={book.title}
        />
      </div>

      {/* Book Details */}
      <div className="book-content">

        <h3>{book.title}</h3>

        <p className="author">
          By {book.author}
        </p>

        {/* Rating */}
        <div className="rating">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />

          <span>
            ({book.rating || 5})
          </span>
        </div>

        {/* Price */}
        <h2 className="price">
          Rs. {book.price}
        </h2>

        {/* Buttons */}
        <div className="book-buttons">

          <button
            className="cart-btn"
            onClick={() => addToCart(book)}
          >
            <FaShoppingCart />
            Add To Cart
          </button>

          <button
            className="wishlist-btn"
            onClick={() => addToWishlist(book)}
          >
            <FaHeart />
          </button>

        </div>

        {/* Details Button */}
        <Link
          to={`/products/${book._id}`}
          className="details-btn"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default BookCard;