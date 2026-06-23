import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const [preview, setPreview] = useState("");
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await API.get(
        `/products/${id}`
      );

      setFormData({
        title: res.data.title,
        author: res.data.author,
        category: res.data.category,
        price: res.data.price,
        stock: res.data.stock,
        description: res.data.description,
      });

      setPreview(res.data.image);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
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

    if (
      !allowedTypes.includes(
        file.type
      )
    ) {
      return setError(
        "Only JPG, PNG and WEBP files are allowed"
      );
    }

    setImage(file);
    setPreview(
      URL.createObjectURL(file)
    );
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
      return setError(
        "All fields are required"
      );
    }

    if (formData.price <= 0) {
      return setError(
        "Price must be greater than zero"
      );
    }

    try {
      setLoading(true);

      const updatedProduct =
        new FormData();

      updatedProduct.append(
        "title",
        formData.title
      );

      updatedProduct.append(
        "author",
        formData.author
      );

      updatedProduct.append(
        "category",
        formData.category
      );

      updatedProduct.append(
        "price",
        formData.price
      );

      updatedProduct.append(
        "stock",
        formData.stock
      );

      updatedProduct.append(
        "description",
        formData.description
      );

      if (image) {
        updatedProduct.append(
          "image",
          image
        );
      }

      await API.put(
        `/products/${id}`,
        updatedProduct
      );

      alert(
        "Product Updated Successfully"
      );

      navigate(
        "/admin/manage-products"
      );
    } catch (err) {
      setError(
        err.response?.data
          ?.message ||
          "Failed To Update Product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">

      <div className="product-form-container">

        <h1>Edit Product</h1>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>
              Book Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={
                handleChange
              }
            />
          </div>

          <div className="form-group">
            <label>
              Author
            </label>

            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={
                handleChange
              }
            />
          </div>

          <div className="form-group">
            <label>
              Category
            </label>

            <select
              name="category"
              value={
                formData.category
              }
              onChange={
                handleChange
              }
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
            <label>
              Price
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={
                handleChange
              }
            />
          </div>

          <div className="form-group">
            <label>
              Stock Quantity
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={
                handleChange
              }
            />
          </div>

          <div className="form-group">
            <label>
              Description
            </label>

            <textarea
              rows="5"
              name="description"
              value={
                formData.description
              }
              onChange={
                handleChange
              }
            />
          </div>

          <div className="form-group">
            <label>
              Change Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={
                handleImageChange
              }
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
              ? "Updating..."
              : "Update Product"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditProduct;