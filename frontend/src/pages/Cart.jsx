import { useState } from "react";
import { FaTrash } from "react-icons/fa";

function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      _id: "1",
      title: "Atomic Habits",
      author: "James Clear",
      price: 2500,
      quantity: 1,
      image:
        "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
    },
  ]);

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item._id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item._id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(
      cartItems.filter(
        (item) => item._id !== id
      )
    );
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleRequest = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    alert("Request Submitted");
  };

  return (
    <div className="cart-page">
      <h1>My Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart Is Empty</h2>
        </div>
      ) : (
        <>
          <div className="cart-container">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="cart-item"
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="cart-details">
                  <h3>{item.title}</h3>

                  <p>
                    {item.author}
                  </p>

                  <h4>
                    Rs. {item.price}
                  </h4>

                  <div className="qty-box">
                    <button
                      onClick={() =>
                        decreaseQty(item._id)
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(item._id)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="delete-btn"
                  onClick={() =>
                    removeItem(item._id)
                  }
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>
              Total : Rs. {total}
            </h2>

            <button
              className="request-btn"
              onClick={handleRequest}
            >
              Request Products
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;