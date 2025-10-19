import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏋️ Fitness Tracker</h2>
      <div>
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/history" className="nav-link">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;
