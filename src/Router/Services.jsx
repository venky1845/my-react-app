import React from "react";
import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div>
      <h2>Our Services</h2>

      <div className="submenu">
        <Link to="web">Web Development</Link>
        <Link to="app">App Development</Link>
        <Link to="uiux">UI/UX Design</Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Services;