import { useState } from "react";
import {
  FaSearch,
  FaTrash,
  FaUserSlash,
  FaUserCheck,
} from "react-icons/fa";

function ManageUsers() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [users, setUsers] = useState([
    {
      _id: "1",
      name: "Shankar",
      email: "shankar@gmail.com",
      role: "User",
      status: "Active",
    },
    {
      _id: "2",
      name: "Kobi",
      email: "kobi@gmail.com",
      role: "User",
      status: "Banned",
    },
    {
      _id: "3",
      name: "Admin",
      email: "admin@gmail.com",
      role: "Admin",
      status: "Active",
    },
  ]);

  const deleteUser = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this user?"
      )
    ) {
      setUsers(
        users.filter(
          (user) => user._id !== id
        )
      );
    }
  };

  const toggleUserStatus = (id) => {
    setUsers(
      users.map((user) =>
        user._id === id
          ? {
              ...user,
              status:
                user.status === "Active"
                  ? "Banned"
                  : "Active",
            }
          : user
      )
    );
  };

  const filteredUsers =
    users.filter(
      (user) =>
        user.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        user.email
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

  return (
    <div className="manage-users">

      <h1>Manage Users</h1>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search users..."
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
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.map(
              (user) => (
                <tr key={user._id}>

                  <td>{user.name}</td>

                  <td>{user.email}</td>

                  <td>{user.role}</td>

                  <td>
                    <span
                      className={`status ${
                        user.status ===
                        "Active"
                          ? "accepted"
                          : "rejected"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className={
                        user.status ===
                        "Active"
                          ? "reject-btn"
                          : "accept-btn"
                      }
                      onClick={() =>
                        toggleUserStatus(
                          user._id
                        )
                      }
                    >
                      {user.status ===
                      "Active" ? (
                        <FaUserSlash />
                      ) : (
                        <FaUserCheck />
                      )}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteUser(
                          user._id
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

export default ManageUsers;