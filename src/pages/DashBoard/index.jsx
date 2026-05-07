import { useState, useEffect } from "react";
import "./index.css";

const Dashboard = () => {
  const donors = JSON.parse(localStorage.getItem("donors")) || [];
  const interested = JSON.parse(localStorage.getItem("interested")) || [];
  const [tab, setTab] = useState("donors"); // 'donors' or 'interested'

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      <div className="tabs">
        <button className={tab === "donors" ? "active" : ""} onClick={() => setTab("donors")}>
          Registered Donors ({donors.length})
        </button>
        <button className={tab === "interested" ? "active" : ""} onClick={() => setTab("interested")}>
          Interested ({interested.length})
        </button>
      </div>

      {tab === "donors" && (
        <div className="stats">
          <div className="stat-box">
            <h3>{donors.length}</h3>
            <p>Total Donors</p>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Blood Group</th><th>Location</th></tr>
            </thead>
            <tbody>
              {donors.map((d, i) => (
                <tr key={i}>
                  <td>{d.name}</td>
                  <td>{d.phone}</td>
                  <td>{d.bloodGroup}</td>
                  <td>{d.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "interested" && (
        <table className="data-table">
          <thead>
            <tr><th>Name</th><th>Phone</th><th>Note</th><th>Date</th></tr>
          </thead>
          <tbody>
            {interested.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td>{p.note}</td>
                <td>{new Date(p.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;