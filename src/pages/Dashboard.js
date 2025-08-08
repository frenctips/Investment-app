import React from "react";
import LiveBids from "../components/LiveBids";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const propertyBanner = "https://images.unsplash.com/photo-1572120360610-d971b9b91d0b?auto=format&fit=crop&w=800&q=80";
const propertyThumbnails = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1572120360610-d971b9b91d0b?auto=format&fit=crop&w=400&q=60",
  "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=400&q=60",
];

// Example growth data for 10 days
const data = [
  { day: "Day 1", balance: 10000 },
  { day: "Day 2", balance: 10008 },
  { day: "Day 3", balance: 10016 },
  { day: "Day 4", balance: 10024 },
  { day: "Day 5", balance: 10032 },
  { day: "Day 6", balance: 10040 },
  { day: "Day 7", balance: 10048 },
  { day: "Day 8", balance: 10056 },
  { day: "Day 9", balance: 10064 },
  { day: "Day 10", balance: 10072 },
];

function Dashboard({ user, balance, error, bids }) {
  return (
    <div className="container">
      <div
        className="banner"
        style={{
          backgroundImage: `url(${propertyBanner})`,
        }}
      >
        Welcome {user.displayName || "Investor"} to Your Property Portfolio
      </div>

      <p style={{ color: "#4b5563", marginBottom: "1rem" }}>
        Email: {user.email}
      </p>

      {error && <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>}

      <div style={{ marginBottom: "2rem" }}>
        <h2>Your Investment Balance</h2>
        <p style={{ fontSize: "1.75rem", fontWeight: "700", color: "#111827" }}>
          {balance !== null ? `$${balance.toLocaleString()}` : "Loading..."}
        </p>
      </div>

      {/* Growing investment trend line chart */}
      <div style={{ width: "100%", height: 250, marginBottom: "2rem" }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="property-thumbnails">
        {propertyThumbnails.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Property ${idx + 1}`}
            loading="lazy"
          />
        ))}
      </div>

      <LiveBids bids={bids} />
    </div>
  );
}

export default Dashboard;
