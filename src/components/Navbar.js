import React from "react";

function Navbar({ onLogout }) {
  return (
    <header className="bg-black text-white px-6 py-4 flex justify-between items-center shadow">
      <div className="font-bold text-xl">Warnock Investment</div>
      <button
        onClick={onLogout}
        className="bg-red-600 hover:bg-red-700 transition rounded px-4 py-2 font-semibold"
      >
        Logout
      </button>
    </header>
  );
}

export default Navbar;
