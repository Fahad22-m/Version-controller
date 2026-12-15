import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg nav-back">
      <div className="container-fluid">
        <Link to="/">
          <img
            src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
            alt="GitHub Logo"
            className="image rounded-5"
          />
        </Link>

        <div className="nav-profile">
          <Link to="/create">
            <p>Create a Repository</p>
          </Link>

          <Link to="/profile">
            <p>Profile</p>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;