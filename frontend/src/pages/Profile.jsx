import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaShoppingCart,
  FaHeart,
  FaClipboardList,
  FaSignOutAlt,
} from "react-icons/fa";

function Profile() {
  const navigate = useNavigate();

  const storedUser =
    JSON.parse(localStorage.getItem("user")) || {};

  const [user, setUser] = useState({
    name: storedUser.name || "",
    email: storedUser.email || "",
    phone: storedUser.phone || "",
    image:
      storedUser.image ||
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setUser({
        ...user,
        image: URL.createObjectURL(file),
      });
    }
  };

  const handleSave = () => {
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    alert("Profile Updated Successfully");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="profile-page">

      <div className="profile-container">

        {/* Left Side */}

        <div className="profile-card">

          <img
            src={user.image}
            alt="Profile"
            className="profile-image"
          />

          <h2>{user.name}</h2>

          <p>{user.email}</p>

          <label className="upload-btn">
            Change Photo
            <input
              type="file"
              hidden
              onChange={handleImageChange}
            />
          </label>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

        {/* Right Side */}

        <div className="profile-details">

          <h2>My Profile</h2>

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>

            <input
              type="text"
              name="phone"
              value={user.phone}
              onChange={handleChange}
            />
          </div>

          <button
            className="save-btn"
            onClick={handleSave}
          >
            Save Changes
          </button>

          {/* Stats */}

          <div className="profile-stats">

            <div className="stat-card">
              <FaShoppingCart />
              <h3>12</h3>
              <p>Cart Items</p>
            </div>

            <div className="stat-card">
              <FaHeart />
              <h3>8</h3>
              <p>Wishlist</p>
            </div>

            <div className="stat-card">
              <FaClipboardList />
              <h3>5</h3>
              <p>Requests</p>
            </div>

            <div className="stat-card">
              <FaUser />
              <h3>Active</h3>
              <p>Account</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;