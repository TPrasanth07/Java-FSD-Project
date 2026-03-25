import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">Disaster Relief</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/report">Report Disaster</Link></li>
        <li><Link to="/help">Request Help</Link></li>
        <li><Link to="/donate">Donate</Link></li>
        <li><Link to="/volunteer">Volunteer</Link></li>
        <li><Link to="/camps">Camps</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin">Admin</Link></li>
      </ul>

    </nav>
  );
}

export default Navbar;