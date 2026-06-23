import { useState } from "react";
import { FaTrash, FaShoppingCart } from "react-icons/fa";

function Wishlist() {
  const [wishlistItems, setWishlistItems] =
    useState([
      {
        _id: "1",
        title: "Atomic Habits",
        author: "James Clear",
        price: 2500,
        image:
          "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
      },
      {
        _id: "2",
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 2200,
        image:
          "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg",
      },
    ]);

  const removeFromWishlist = (id) => {
    setWishlistItems(
      wishlistItems.filter(
        (item) => item._id !== id
      )
    );
  };

  const moveToCart = (item) => {
    console.log("Moved To Cart", item);

    setWishlistItems(
      wishlistItems.filter(
        (book) => book._id !== item._id
      )
    );
  };

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <h2>
            Your Wishlist Is Empty
          </h2>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div
              key={item._id}
              className="wishlist-card"
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="wishlist-content">
                <h3>{item.title}</h3>

                <p>{item.author}</p>

                <h4>
                  Rs. {item.price}
                </h4>

                <div className="wishlist-buttons">

                  <button
                    className="move-cart-btn"
                    onClick={() =>
                      moveToCart(item)
                    }
                  >
                    <FaShoppingCart />
                    Move To Cart
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromWishlist(
                        item._id
                      )
                    }
                  >
                    <FaTrash />
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;