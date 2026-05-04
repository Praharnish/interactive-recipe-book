// Author: Harnish Prajapati, Krish Patel


import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg app-navbar">
      <div className="container">
        <NavLink className="navbar-brand app-brand d-inline-flex align-items-center gap-2" to="/">
          <img
            src="/recipe-book.ico"
            alt="Recipe Book Icon"
            width="28"
            height="28"
          />
          Interactive Recipe Book
        </NavLink>

        <div className="navbar-nav ms-auto">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active fw-bold" : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/recipes"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active fw-bold" : ""}`
            }
          >
            Recipes
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active fw-bold" : ""}`
            }
          >
            Add Recipe
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active fw-bold" : ""}`
            }
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


