import { useState } from "react";

function UpdateClaim({ setPage, selectedClaim }) {
  const [status, setStatus] = useState(selectedClaim.status);
  const [comment, setComment] = useState("");

  const update = () => {
    if (comment.trim() === "") {
      alert("Comment is required to update claim");
      return;
    }

    fetch("http://localhost/Claim-Management-System/backend/update_claim.php", {
      method: "POST",
      body: JSON.stringify({
        id: selectedClaim.id,
        status,
        comment,
      }),
    }).then(() => {
      alert("Claim Updated");
      setPage("dashboard");
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Update Claim</h2>

        <p><b>Claim No:</b> {selectedClaim.claim_number}</p>
        <p><b>Customer:</b> {selectedClaim.customer_name}</p>

        <select
          style={styles.input}
          onChange={(e) => setStatus(e.target.value)}
          value={status}
        >
          <option>Pending</option>
          <option>Open</option>
          <option>Approved</option>
          <option>Closed</option>
        </select>

        <textarea
          style={styles.textarea}
          placeholder="Enter comment (required)"
          onChange={(e) => setComment(e.target.value)}
        />

        <button style={styles.updateBtn} onClick={update}>
          Update Claim
        </button>

        <button style={styles.backBtn} onClick={() => setPage("dashboard")}>
          Back
        </button>
      </div>
    </div>
  );
}

export default UpdateClaim;

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
    fontFamily: "Arial",
  },

  card: {
    width: "400px",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
  },

  textarea: {
    width: "100%",
    height: "100px",
    marginTop: "10px",
    padding: "10px",
  },

  updateBtn: {
    width: "100%",
    backgroundColor: "#27ae60",
    color: "white",
    padding: "10px",
    marginTop: "10px",
    border: "none",
    borderRadius: "6px",
  },

  backBtn: {
    width: "100%",
    backgroundColor: "#e74c3c",
    color: "white",
    padding: "10px",
    marginTop: "10px",
    border: "none",
    borderRadius: "6px",
  },
};