import {
  FaUsers,
  FaBook,
  FaClipboardList,
  FaCheckCircle,
  FaTimesCircle,
  FaMoneyBillWave,
} from "react-icons/fa";

function Dashboard() {
  const stats = [
    {
      title: "Total Users",
      value: 120,
      icon: <FaUsers />,
      className: "users",
    },
    {
      title: "Products",
      value: 85,
      icon: <FaBook />,
      className: "products",
    },
    {
      title: "Requests",
      value: 45,
      icon: <FaClipboardList />,
      className: "requests",
    },
    {
      title: "Accepted",
      value: 32,
      icon: <FaCheckCircle />,
      className: "accepted",
    },
    {
      title: "Rejected",
      value: 13,
      icon: <FaTimesCircle />,
      className: "rejected",
    },
    {
      title: "Revenue",
      value: "Rs. 250,000",
      icon: <FaMoneyBillWave />,
      className: "revenue",
    },
  ];

  const recentRequests = [
    {
      id: 1,
      user: "Shankar",
      product: "Atomic Habits",
      status: "Accepted",
    },
    {
      id: 2,
      user: "Kobi",
      product: "Deep Work",
      status: "Pending",
    },
    {
      id: 3,
      user: "Ravi",
      product: "Rich Dad Poor Dad",
      status: "Rejected",
    },
  ];

  return (
    <div className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      {/* Statistics Cards */}

      <div className="stats-grid">

        {stats.map((item, index) => (
          <div
            key={index}
            className={`stat-box ${item.className}`}
          >
            <div className="stat-icon">
              {item.icon}
            </div>

            <div>
              <h2>{item.value}</h2>
              <p>{item.title}</p>
            </div>
          </div>
        ))}

      </div>

      {/* Recent Requests */}

      <div className="dashboard-table">

        <h2>Recent Requests</h2>

        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Product</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {recentRequests.map(
              (request) => (
                <tr key={request.id}>
                  <td>
                    {request.user}
                  </td>

                  <td>
                    {request.product}
                  </td>

                  <td>
                    <span
                      className={`status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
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

export default Dashboard;