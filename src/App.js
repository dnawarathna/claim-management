import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AddClaim from "./AddClaim";
import ClaimDetails from "./ClaimDetails";
import UpdateClaim from "./UpdateClaim";

function App() {
  const [page, setPage] = useState("login");
  const [selectedClaim, setSelectedClaim] = useState(null);

  return (
    <div>
      {/* LOGIN */}
      {page === "login" && <Login setPage={setPage} />}

      {/* DASHBOARD */}
      {page === "dashboard" && (
        <Dashboard
          key={Date.now()}  // force refresh
          setPage={setPage}
          setSelectedClaim={setSelectedClaim}
        />
      )}

      {/* ADD CLAIM */}
      {page === "add" && <AddClaim setPage={setPage} />}

      {/* CLAIM DETAILS */}
      {page === "details" && (
        <ClaimDetails
          setPage={setPage}
          selectedClaim={selectedClaim}
        />
      )}

      {/* UPDATE CLAIM */}
      {page === "update" && (
        <UpdateClaim
          setPage={setPage}
          selectedClaim={selectedClaim}
        />
      )}
    </div>
  );
}

export default App;
