import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link href="/" className="navbar-logo" style={{ marginBottom: 0 }}>
                            <div className="logo-icon">D</div>
                            <span>DataForge<span className="text-accent">.</span>AI</span>
                        </Link>
                        <p>
                            AI-powered data analysis that transforms your spreadsheets into
                            executive insights, professional charts, and automated reports.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Product</h4>
                        <Link href="/#capabilities">Capabilities</Link>
                        <Link href="/#services">Services</Link>
                        <Link href="/#how-it-works">How It Works</Link>
                        <Link href="/login">Dashboard</Link>
                    </div>

                    <div className="footer-col">
                        <h4>Resources</h4>
                        <a href="#">Documentation</a>
                        <a href="#">API Reference</a>
                        <a href="#">Blog</a>
                        <a href="#">Changelog</a>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <a href="#">About</a>
                        <a href="#">Contact</a>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>&copy; {new Date().getFullYear()} DataForge.AI. All rights reserved.</span>
                    <span>Powered by Gemini AI &bull; Built with Next.js</span>
                </div>
            </div>
        </footer>
    );
}
