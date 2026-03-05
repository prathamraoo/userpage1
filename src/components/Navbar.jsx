import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-links">
        <Link to="/">About</Link>
        <Link to="/fleet">Fleet</Link>
        <Link to="/advantages">Advantages</Link>
        <Link to="/global">Global</Link>
        <Link to="/booking">Book</Link>
      </div>

      <div className="nav-right">
        <span className="contact-info">+91 7338070501</span>
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/register" className="register-btn">Register</Link>
      </div>
    </nav>
  );
}
