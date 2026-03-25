import { useEffect, useState } from "react";

function Admin() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/help")
      .then(res => res.json())
      .then(data => setRequests(data));
  }, []);
  
  return (
    <div className="admin-page">

      {/* DASHBOARD HEADER */}
      <div className="admin-header">
        <h1>🧑‍💻 Admin Dashboard</h1>
        <p>Manage disaster reports, volunteers, donations, and camps efficiently.</p>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="dashboard-cards">

        <div className="card">
          <h3>Disasters Reported</h3>
          <p>3</p>
        </div>

        <div className="card">
          <h3>Active Volunteers</h3>
          <p>0</p>
        </div>

        <div className="card">
          <h3>Total Donations</h3>
          <p>0</p>
        </div>

        <div className="card">
          <h3>Relief Camps</h3>
          <p>4</p>
        </div>

      </div>

      {/* DISASTER REPORTS TABLE */}
      <div className="table-section">
        <h2>Recent Disaster Reports</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Location</th>
              <th>Type</th>
              <th>Severity</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Ravi Kumar</td>
              <td>Chennai</td>
              <td>Flood</td>
              <td>Severe</td>
              <td>2026-03-12</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Meena</td>
              <td>Madurai</td>
              <td>Fire</td>
              <td>Critical</td>
              <td>2026-03-11</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Arjun</td>
              <td>Coimbatore</td>
              <td>Earthquake</td>
              <td>Moderate</td>
              <td>2026-03-10</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* OPTIONAL CHART PLACEHOLDER */}
      <div className="chart-section">
        <h2>Monthly Reports Overview</h2>
        <div className="chart-placeholder">
          {/* You can later integrate Chart.js or Recharts */}
          <p>📊 Chart Coming Soon</p>
        </div>
      </div>

    </div>
  );
}

export default Admin;