import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      return setError(
        "Only JPG, PNG and WEBP images are allowed"
      );
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.title ||
      !formData.author ||
      !formData.category ||
      !formData.price ||
      !formData.stock ||
      !formData.description
    ) {
      return setError("All fields are required");
    }

    if (formData.price <= 0) {
      return setError(
        "Price must be greater than zero"
      );
    }

    if (formData.stock < 0) {
      return setError(
        "Invalid stock quantity"
      );
    }

    if (!image) {
      return setError(
        "Please upload a product image"
      );
    }

    try {
      setLoading(true);

      const productData = new FormData();

      productData.append(
        "title",
        formData.title
      );

      productData.append(
        "author",
        formData.author
      );

      productData.append(
        "category",
        formData.category
      );

      productData.append(
        "price",
        formData.price
      );

      productData.append(
        "stock",
        formData.stock
      );

      productData.append(
        "description",
        formData.description
      );

      productData.append(
        "image",
        image
      );

      await API.post(
        "/products",
        productData
      );

      alert(
        "Product Added Successfully"
      );

      navigate(
        "/admin/manage-products"
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed To Add Product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">

      <div className="product-form-container">

        <h1>Add New Product</h1>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Book Title</label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Author</label>

            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">
                Select Category
              </option>

              <option value="Programming">
                Programming
              </option>

              <option value="Business">
                Business
              </option>

              <option value="Technology">
                Technology
              </option>

              <option value="Education">
                Education
              </option>

              <option value="Novel">
                Novel
              </option>
            </select>
          </div>

          <div className="form-group">
            <label>Price</label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Stock Quantity</label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Product Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {preview && (
            <div className="image-preview">
              <img
                src={preview}
                alt="Preview"
              />
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
          >
            {loading
              ? "Adding Product..."
              : "Add Product"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;