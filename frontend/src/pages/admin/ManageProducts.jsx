import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaSearch,
} from "react-icons/fa";

function ManageProducts() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [products, setProducts] =
    useState([
      {
        _id: "1",
        title: "Atomic Habits",
        category: "Self Help",
        price: 2500,
        stock: 20,
      },
      {
        _id: "2",
        title: "Deep Work",
        category: "Productivity",
        price: 2800,
        stock: 15,
      },
      {
        _id: "3",
        title: "Rich Dad Poor Dad",
        category: "Business",
        price: 2200,
        stock: 30,
      },
    ]);

  const deleteProduct = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this product?"
      )
    ) {
      setProducts(
        products.filter(
          (product) =>
            product._id !== id
        )
      );
    }
  };

  const filteredProducts =
    products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  return (
    <div className="manage-products">

      <div className="page-header">

        <h1>
          Manage Products
        </h1>

        <Link
          to="/admin/add-product"
          className="add-product-btn"
        >
          <FaPlus />
          Add Product
        </Link>

      </div>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
        />

      </div>

      <div className="admin-table-container">

        <table className="admin-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Book Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredProducts.map(
              (
                product,
                index
              ) => (
                <tr
                  key={product._id}
                >
                  <td>
                    {index + 1}
                  </td>

                  <td>
                    {product.title}
                  </td>

                  <td>
                    {product.category}
                  </td>

                  <td>
                    Rs.
                    {product.price}
                  </td>

                  <td>
                    {product.stock}
                  </td>

                  <td>

                    <Link
                      to={`/admin/edit-product/${product._id}`}
                      className="edit-btn"
                    >
                      <FaEdit />
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteProduct(
                          product._id
                        )
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageProducts;