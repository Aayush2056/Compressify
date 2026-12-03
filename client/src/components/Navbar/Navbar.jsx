import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">

                <Link to="/" className="nav-logo">
                    <span className="logo-icon">C</span>
                    <span>Compressify</span>
                </Link>

                <div className="nav-links">
                    <Link to="/#home">Home</Link>
                    <Link to="/#features">Features</Link>
                    <Link to="/#how-it-works">How It Works</Link>
                </div>

                <div className="nav-badge">
                    <span className="status-dot"></span>
                    Free Tool
                </div>

            </div>
        </nav>
    );
}

export default Navbar;