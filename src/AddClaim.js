import { useState } from "react";

function AddClaim({ setPage }) {
  const [form, setForm] = useState({});

  const submit = () => {
    fetch("http://localhost/Claim-Management-System/backend/add_claim.php", {
      method: "POST",
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(() => {
        alert("Claim Added");
        setPage("dashboard");
      });
  };

  return (
    <div>
      <h2>Add Claim</h2>

      <input placeholder="Claim Number"
        onChange={e => setForm({ ...form, claim_number: e.target.value })}
      />
      <br />

      <input placeholder="Customer Name"
        onChange={e => setForm({ ...form, customer_name: e.target.value })}
      />
      <br />

      <input placeholder="Vehicle Number"
        onChange={e => setForm({ ...form, vehicle_number: e.target.value })}
      />
      <br />

      <input type="date"
        onChange={e => setForm({ ...form, accident_date: e.target.value })}
      />
      <br />

      <input placeholder="Claim Value"
        onChange={e => setForm({ ...form, claim_value: e.target.value })}
      />
      <br /><br />

      <button onClick={submit}>Submit</button>
      <button onClick={() => setPage("dashboard")}>Back</button>
    </div>
  );
}

export default AddClaim;