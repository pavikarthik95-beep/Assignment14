import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333" }}>
      <Link to="/" style={{ color: "white", marginRight: "10px" }}>Login</Link>
      <Link to="/register" style={{ color: "white", marginRight: "10px" }}>Register</Link>
      <Link to="/dashboard" style={{ color: "white", marginRight: "10px" }}>Dashboard</Link>
      <Link to="/add" style={{ color: "white" }}>Add Customer</Link>
    </nav>
  );
}

export default Navbar;