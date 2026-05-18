import { useEffect, useState } from "react";

function Dashboard({ setPage, setSelectedClaim }) {
  const [claims, setClaims] = useState([]);

  // 🔹 LOAD CLAIMS
  const load = () => {
    fetch("http://localhost/Claim-Management-System/backend/get_claims.php")
      .then((res) => res.json())
      .then((data) => setClaims(data));
  };

  useEffect(() => {
    load();
  }, []);

  // 🔹 ACTIONS
  const openClaim = (claim) => {
    setSelectedClaim(claim);
    setPage("details");
  };

  const approve = (id) => {
    fetch("http://localhost/Claim-Management-System/backend/approve_claim.php", {
      method: "POST",
      body: JSON.stringify({ id }),
    }).then(() => load());
  };

  const remove = (id) => {
    if (!window.confirm("Delete this claim?")) return;

    fetch("http://localhost/Claim-Management-System/backend/delete_claim.php", {
      method: "POST",
      body: JSON.stringify({ id }),
    }).then(() => load());
  };

  // 🔹 STATS
  const total = claims.length;
  const pending = claims.filter((c) => c.status === "Pending").length;
  const open = claims.filter((c) => c.status === "Open").length;
  const approved = claims.filter((c) => c.status === "Approved").length;

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Claim Management Dashboard</h2>

        <div>
          <button style={styles.addBtn} onClick={() => setPage("add")}>
            + Add Claim
          </button>

          <button style={styles.logoutBtn} onClick={() => setPage("login")}>
            Logout
          </button>
        </div>
      </div>

      {/* 📊 CARDS */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h4>Total</h4>
          <h2>{total}</h2>
        </div>

        <div style={styles.card}>
          <h4>Pending</h4>
          <h2 style={{ color: "#f39c12" }}>{pending}</h2>
        </div>

        <div style={styles.card}>
          <h4>Open</h4>
          <h2 style={{ color: "#3498db" }}>{open}</h2>
        </div>

        <div style={styles.card}>
          <h4>Approved</h4>
          <h2 style={{ color: "#2ecc71" }}>{approved}</h2>
        </div>
      </div>

      {/* TABLE */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.trHead}>
            <th>Claim No</th>
            <th>Customer</th>
            <th>Vehicle</th>
            <th>Date</th>
            <th>Value</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {claims.map((c) => (
            <tr key={c.id} style={styles.tr}>
              <td>{c.claim_number}</td>
              <td>{c.customer_name}</td>
              <td>{c.vehicle_number}</td>
              <td>{c.accident_date}</td>
              <td>{c.claim_value}</td>

              {/* STATUS */}
              <td>
                <span
                  style={{
                    ...styles.status,
                    backgroundColor:
                      c.status === "Pending"
                        ? "#f39c12"
                        : c.status === "Open"
                        ? "#3498db"
                        : c.status === "Approved"
                        ? "#2ecc71"
                        : "#7f8c8d",
                  }}
                >
                  {c.status}
                </span>
              </td>

              {/* ACTION BUTTONS */}
              <td>
                <div style={styles.actionGroup}>
                  <button style={styles.openBtn} onClick={() => openClaim(c)}>
                    Open
                  </button>

                  <button
                    style={styles.updateBtn}
                    onClick={() => {
                      setSelectedClaim(c);
                      setPage("update");
                    }}
                  >
                    Update
                  </button>

                  <button
                    style={styles.approveBtn}
                    onClick={() => approve(c.id)}
                  >
                    Approve
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() => remove(c.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  cardContainer: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
  },

  card: {
    flex: 1,
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  trHead: {
    backgroundColor: "#2c3e50",
    color: "white",
  },

  tr: {
    textAlign: "center",
    borderBottom: "1px solid #ddd",
  },

  status: {
    color: "white",
    padding: "5px 10px",
    borderRadius: "12px",
    fontSize: "12px",
  },

  actionGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "5px",
  },

  addBtn: {
    backgroundColor: "#3498db",
    color: "white",
    padding: "8px 12px",
    border: "none",
    marginRight: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  logoutBtn: {
    backgroundColor: "#e74c3c",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  openBtn: {
    backgroundColor: "#2980b9",
    color: "white",
    padding: "5px 8px",
    border: "none",
    borderRadius: "5px",
  },

  updateBtn: {
    backgroundColor: "#8e44ad",
    color: "white",
    padding: "5px 8px",
    border: "none",
    borderRadius: "5px",
  },

  approveBtn: {
    backgroundColor: "#27ae60",
    color: "white",
    padding: "5px 8px",
    border: "none",
    borderRadius: "5px",
  },

  deleteBtn: {
    backgroundColor: "#c0392b",
    color: "white",
    padding: "5px 8px",
    border: "none",
    borderRadius: "5px",
  },
};