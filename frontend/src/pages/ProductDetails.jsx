import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

import Loading from "../components/Loading";
import API from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await API.get(
        `/products/${id}`
      );

      setBook(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const addToCart = () => {
    console.log("Add To Cart", book);
  };

  const addToWishlist = () => {
    console.log("Add To Wishlist", book);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="product-details">

      <div className="product-container">

        {/* Left */}
        <div className="product-image">
          <img
            src={book.image}
            alt={book.title}
          />
        </div>

        {/* Right */}
        <div className="product-info">

          <h1>{book.title}</h1>

          <p className="author">
            Author: {book.author}
          </p>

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

          <h2 className="price">
            Rs. {book.price}
          </h2>

          <p className="description">
            {book.description}
          </p>

          <div className="quantity-box">

            <label>
              Quantity:
            </label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(e.target.value)
              }
            />

          </div>

          <div className="action-buttons">

            <button
              className="cart-btn"
              onClick={addToCart}
            >
              <FaShoppingCart />
              Add To Cart
            </button>

            <button
              className="wishlist-btn"
              onClick={addToWishlist}
            >
              <FaHeart />
              Wishlist
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;