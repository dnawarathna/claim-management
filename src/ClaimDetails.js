import { useEffect, useState } from "react";

function ClaimDetails({ setPage, selectedClaim }) {
  const [claim, setClaim] = useState(selectedClaim);
  const [comment, setComment] = useState("");

  // ✅ FIX: useEffect instead of useState
  useEffect(() => {
    if (claim && claim.status !== "Open") {
      fetch("http://localhost/Claim-Management-System/backend/update_claim.php", {
        method: "POST",
        body: JSON.stringify({
          id: claim.id,
          status: "Open",
          comment: "Viewed claim",
        }),
      }).then(() => {
        // ✅ UPDATE LOCAL STATE IMMEDIATELY
        setClaim({ ...claim, status: "Open" });
      });
    }
  }, []);
 
 
 
 
 
 
 
 
 
 
 

  if (!claim) return <h3>No Claim Selected</h3>;

  // APPROVE
  const approve = () => {
    fetch("http://localhost/Claim-Management-System/backend/approve_claim.php", {
      method: "POST",
      body: JSON.stringify({ id: claim.id }),
    }).then(() => {
      alert("Claim Approved");
      setPage("dashboard");
    });
  };

  // DELETE
  const remove = () => {
    if (!window.confirm("Are you sure you want to delete this claim?")) return;

    fetch("http://localhost/Claim-Management-System/backend/delete_claim.php", {
      method: "POST",
      body: JSON.stringify({ id: claim.id }),
    }).then(() => {
      alert("Deleted");
      setPage("dashboard");
    });
  };

  // UPDATE
  const update = () => {
    if (comment.trim() === "") {
      alert("Comment required");
      return;
    }

    fetch("http://localhost/Claim-Management-System/backend/update_claim.php", {
      method: "POST",
      body: JSON.stringify({
        id: claim.id,
        status: claim.status,
        comment,
      }),
    }).then(() => {
      alert("Updated");
      setComment("");
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Claim Details</h2>

        <input
          style={styles.input}
          value={claim.customer_name}
          onChange={(e) =>
            setClaim({ ...claim, customer_name: e.target.value })
          }
        />

        <input
          style={styles.input}
          value={claim.vehicle_number}
          onChange={(e) =>
            setClaim({ ...claim, vehicle_number: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="date"
          value={claim.accident_date}
          onChange={(e) =>
            setClaim({ ...claim, accident_date: e.target.value })
          }
        />

        <input
          style={styles.input}
          value={claim.claim_value}
          onChange={(e) =>
            setClaim({ ...claim, claim_value: e.target.value })
          }
        />

        <select
          style={styles.input}
          value={claim.status}
          onChange={(e) =>
            setClaim({ ...claim, status: e.target.value })
          }
        >
          <option>Pending</option>
          <option>Open</option>
          <option>Approved</option>
          <option>Closed</option>
        </select>

        <textarea
          style={styles.textarea}
          placeholder="Enter comment (required)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div style={styles.buttonRow}>
          <button style={styles.updateBtn} onClick={update}>
            Update
          </button>

          <button style={styles.approveBtn} onClick={approve}>
            Approve
          </button>

          <button style={styles.deleteBtn} onClick={remove}>
            Delete
          </button>

          <button style={styles.backBtn} onClick={() => setPage("dashboard")}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClaimDetails;

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
  },

  card: {
    width: "420px",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },

  textarea: {
    width: "100%",
    height: "80px",
    marginBottom: "10px",
  },

  buttonRow: {
    display: "flex",
    gap: "8px",
  },

  updateBtn: {
    flex: 1,
    background: "#3498db",
    color: "white",
    padding: "10px",
    border: "none",
  },

  approveBtn: {
    flex: 1,
    background: "#27ae60",
    color: "white",
    padding: "10px",
    border: "none",
  },

  deleteBtn: {
    flex: 1,
    background: "#e74c3c",
    color: "white",
    padding: "10px",
    border: "none",
  },

  backBtn: {
    flex: 1,
    background: "#7f8c8d",
    color: "white",
    padding: "10px",
    border: "none",
  },
};