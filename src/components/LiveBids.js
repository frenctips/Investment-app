import React, { useEffect, useRef } from "react";

function LiveBids({ bids }) {
  const lastBidRef = useRef(null);

  useEffect(() => {
    if (lastBidRef.current) {
      lastBidRef.current.style.animation = "fadeIn 0.5s ease";
      setTimeout(() => {
        if (lastBidRef.current) {
          lastBidRef.current.style.animation = "";
        }
      }, 500);
    }
  }, [bids]);

  return (
    <div className="live-bids">
      <h2>Live Bids</h2>
      <ul>
        {bids.map((bid, idx) => (
          <li
            key={idx}
            ref={idx === 0 ? lastBidRef : null}
            style={{ fontWeight: idx === 0 ? "700" : "400" }}
          >
            {bid}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LiveBids;
