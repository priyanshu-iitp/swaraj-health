
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 6%",
      background: "#ffffff",
      borderBottom: "1px solid #e5eee8"
    }}>
      <Link to="/" style={{
        fontSize: "25px",
        fontWeight: "800",
        color: "#15945a",
        textDecoration: "none"
      }}>
        Swaraj Health
      </Link>

      <div style={{ display: "flex", gap: "22px" }}>
        <Link to="/">Home</Link>
        <Link to="/hospitals">Hospitals</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/emergency">Emergency</Link>
        <Link to="/health-assistant">Health Assistant</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
