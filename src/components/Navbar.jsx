import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="navbar-container">

        <div className="logo">
          <h2>CryptoTracker</h2>
        </div>

        <ul className="nav-links">

          <li>
            <NavLink to="/" className="nav-item">
              Home
            </NavLink>
          </li>


        </ul>

      </div>

    </nav>
  );
};

export default Navbar;