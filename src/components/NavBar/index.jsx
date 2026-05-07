import { Link } from "react-router-dom";
import "./index.css";

export default function NavBar() {
  return (
    <nav className="nav">
      <h2 className="logo">Blood Bank</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/donor">Become Donor</Link>
        <Link to="/search">Search</Link>
        <Link to="/interested">Interested</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}