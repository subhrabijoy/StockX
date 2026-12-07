
import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className="border-bottom mb-5">
      <div className="container">
        <nav className="navbar bg-white">
          <Link className="navbar-brand" to="/">
            <img
              src="/Zerodha%20images/logo.svg"
              alt="Zerodha"
              style={{ width: "180px" }}
            />
          </Link>

          <div className="p-1">
            <ul className="navbar-nav flex-row align-items-center">
              <li className="nav-item fs-5 p-2 mx-2">
                <Link className="nav-link" to="/signup">Signup</Link>
              </li>
              <li className="nav-item fs-5 p-2 mx-2">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item fs-5 p-2 mx-2">
                <Link className="nav-link" to="products">Products</Link>
              </li>
              <li className="nav-item fs-5 p-2 mx-2">
                <Link className="nav-link" to="pricing">Pricing</Link>
              </li>
              <li className="nav-item fs-5 p-2 mx-2">
                <Link className="nav-link" to="support">Support</Link>
              </li>
              <li className="nav-item fs-3 p-2 mx-2">
                <i className="fa-solid fa-bars"></i>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
