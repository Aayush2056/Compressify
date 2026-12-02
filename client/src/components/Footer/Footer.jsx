import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <h3>
                        <span>C</span> Compressify
                    </h3>

                    <p>
                        Compress your videos without compromising
                        on quality.
                    </p>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Compressify.
                        All rights reserved.
                    </p>

                    <p>Fast. Simple. Free.</p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;