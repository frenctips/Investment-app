import React, { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import Auth from "./Auth";

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Withdraw from "./pages/Withdraw";
import Invest from "./pages/Invest";

function App() {
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(null);
  const [bids, setBids] = useState([]);
  const [error, setError] = useState("");

  const FAKE_BIDS = [
    "Riley M Invested $500,000",
    "Phillip Invested  $200,500",
    "Jerry V Invested  $170,000",
    "Lucia D Invested $800,200",
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadBalance = async () => {
      if (user) {
        const ref = doc(db, "users", user.uid);
        try {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            const data = snap.data();
            const growthRate = 0.0015; // 0.15%
            const newBalance = Number((data.balance * (1 + growthRate)).toFixed(2));
            setBalance(newBalance);
            await updateDoc(ref, { balance: newBalance });
            setError("");
          } else {
            setError("Account data not found.");
          }
        } catch (err) {
          setError("Failed to load data. You may be offline.");
          console.error("Firestore error:", err.message);
        }
      }
    };
    if (user) loadBalance();
  }, [user]);

  useEffect(() => {
    if (user) {
      const interval = setInterval(() => {
        setBids((prev) => [
          FAKE_BIDS[Math.floor(Math.random() * FAKE_BIDS.length)],
          ...prev.slice(0, 4),
        ]);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.reload();
  };

  if (!user) return <Auth onAuth={setUser} />;

  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex flex-col flex-grow">
          <Navbar onLogout={handleLogout} />
          <main className="p-6 flex-grow overflow-auto">
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <Dashboard user={user} balance={balance} error={error} bids={bids} />
                }
              />
              <Route path="/invest" element={<Invest />} />
              <Route path="/withdraw" element={<Withdraw />} />
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
