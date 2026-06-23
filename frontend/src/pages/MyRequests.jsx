import { useState } from "react";

function MyRequests() {
  const [requests] = useState([
    {
      _id: "1",
      product: "Atomic Habits",
      quantity: 2,
      status: "Pending",
      date: "2026-06-20",
    },
    {
      _id: "2",
      product: "Rich Dad Poor Dad",
      quantity: 1,
      status: "Accepted",
      date: "2026-06-18",
    },
    {
      _id: "3",
      product: "Deep Work",
      quantity: 3,
      status: "Rejected",
      date: "2026-06-15",
    },
  ]);

  const getStatusClass = (status) => {
    switch (status) {
      case "Accepted":
        return "status accepted";

      case "Rejected":
        return "status rejected";

      default:
        return "status pending";
    }
  };

  return (
    <div className="requests-page">
      <h1>My Requests</h1>

      {requests.length === 0 ? (
        <div className="empty-requests">
          <h2>No Requests Found</h2>
        </div>
      ) : (
        <div className="table-container">
          <table className="request-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Request Date</th>
              </tr>
            </thead>

            <tbody>
              {requests.map(
                (request, index) => (
                  <tr key={request._id}>
                    <td>{index + 1}</td>

                    <td>
                      {request.product}
                    </td>

                    <td>
                      {request.quantity}
                    </td>

                    <td>
                      <span
                        className={getStatusClass(
                          request.status
                        )}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td>
                      {request.date}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyRequests;