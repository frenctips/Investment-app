import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkClasses = ({ isActive }) =>
    `block px-4 py-3 rounded-lg mb-1 font-semibold ${
      isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen p-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-6 text-blue-700">Warnock Group</h2>
      <nav className="flex flex-col flex-grow">
        <NavLink to="/dashboard" className={linkClasses}>
          Dashboard
        </NavLink>
        <NavLink to="/invest" className={linkClasses}>
          Invest
        </NavLink>
        <NavLink to="/withdraw" className={linkClasses}>
          Withdraw
        </NavLink>
      </nav>
      <div className="mt-auto text-sm text-gray-500">
        &copy; 2025 Warnock Investment
      </div>
    </aside>
  );
}

export default Sidebar;
