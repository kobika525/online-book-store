import { useState } from "react";
import { FaCheck, FaTimes, FaSearch } from "react-icons/fa";

function ManageRequests() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const [requests, setRequests] =
    useState([
      {
        _id: "1",
        user: "Shankar",
        product: "Atomic Habits",
        quantity: 2,
        status: "Pending",
        date: "2026-06-20",
      },
      {
        _id: "2",
        user: "Kobi",
        product: "Deep Work",
        quantity: 1,
        status: "Accepted",
        date: "2026-06-18",
      },
      {
        _id: "3",
        user: "Ravi",
        product: "Rich Dad Poor Dad",
        quantity: 3,
        status: "Rejected",
        date: "2026-06-15",
      },
    ]);

  const updateStatus = (
    id,
    newStatus
  ) => {
    setRequests(
      requests.map((request) =>
        request._id === id
          ? {
              ...request,
              status: newStatus,
            }
          : request
      )
    );
  };

  const filteredRequests =
    requests.filter(
      (request) =>
        request.user
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        request.product
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

  return (
    <div className="manage-requests">

      <h1>
        Manage Product Requests
      </h1>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search requests..."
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
              <th>User</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredRequests.map(
              (request) => (
                <tr
                  key={request._id}
                >
                  <td>
                    {request.user}
                  </td>

                  <td>
                    {request.product}
                  </td>

                  <td>
                    {request.quantity}
                  </td>

                  <td>
                    {request.date}
                  </td>

                  <td>
                    <span
                      className={`status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td>

                    {request.status ===
                      "Pending" && (
                      <>

                        <button
                          className="accept-btn"
                          onClick={() =>
                            updateStatus(
                              request._id,
                              "Accepted"
                            )
                          }
                        >
                          <FaCheck />
                        </button>

                        <button
                          className="reject-btn"
                          onClick={() =>
                            updateStatus(
                              request._id,
                              "Rejected"
                            )
                          }
                        >
                          <FaTimes />
                        </button>

                      </>
                    )}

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

export default ManageRequests;