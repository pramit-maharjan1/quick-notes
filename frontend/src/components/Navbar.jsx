import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  let authLinks;

  if (!token) {
    authLinks = (
      <>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </>
    );
  } else {
    authLinks = (
      <button onClick={handleLogout}className="logg">Logout</button>
    );
  }

  return (
    <nav className="navbar">
      <h2 className="logo">Quicknotes</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/all">All Notes</Link>

        {authLinks} {/* ✅ no ternary */}
      </div>
    </nav>
  );
};

export default Navbar;