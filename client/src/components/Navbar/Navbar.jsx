import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-container">

                <a href="/" className="nav-logo">
                    <span className="logo-icon">C</span>
                    <span>Compressify</span>
                </a>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#how-it-works">How It Works</a>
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