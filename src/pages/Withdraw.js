import React, { useEffect, useState } from "react";

export default function Withdraw() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setShowModal(true);
    const timer = setTimeout(() => setShowModal(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container">
      <h1>Withdrawals</h1>
      {showModal && (
        <div className="withdraw-modal">
          Sorry, withdrawals can only be done 3 months after investment.
        </div>
      )}
      <p style={{ marginTop: "1rem" }}>
        Withdrawals will be processed after the lock-in period of 3 months.
      </p>
    </div>
  );
}
