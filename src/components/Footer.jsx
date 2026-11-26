
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="sbf">

            {/* Decorative background */}
            <div className="sbf-glow"></div>

            <div className="container sbf-container">

                {/* Main Footer */}
                <div className="row sbf-main">

                    {/* Brand Section */}
                    <div className="col-lg-5 col-md-12 sbf-brand-col">

                        <Link to="/" className="sbf-brand">
                            Skill<span>Bridge</span>
                            <span className="sbf-brand-dot"></span>
                        </Link>

                        <p className="sbf-tagline">
                            Your career journey starts here.
                        </p>

                        <p className="sbf-about">
                            Bridge the gap between your skills and your dream job.
                            Match your skills with job descriptions, follow a
                            personalized learning roadmap, and build a professional
                            resume, all in one place.
                        </p>

                        <a
                            href="https://www.linkedin.com/in/sourabh1142"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sbf-social"
                            aria-label="Connect with me on LinkedIn"
                        >
                            <span className="sbf-social-icon">in</span>
                            Connect on LinkedIn
                            <span className="sbf-social-arrow">↗</span>
                        </a>

                    </div>

                    {/* Product Section */}
                    <div className="col-lg-3 col-6 sbf-link-col">

                        <h6 className="sbf-heading">
                            Product
                        </h6>

                        <ul className="sbf-links">
                            <li>
                                <span className="sbf-link-dot"></span>
                                Job Matcher
                            </li>
                            <li>
                                <span className="sbf-link-dot"></span>
                                Learning Roadmap
                            </li>
                            <li>
                                <span className="sbf-link-dot"></span>
                                Saved Jobs
                            </li>
                            <li>
                                <span className="sbf-link-dot"></span>
                                Resume Builder
                            </li>
                        </ul>

                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-3 col-6 sbf-link-col">

                        <h6 className="sbf-heading">
                            Get Started
                        </h6>

                        <ul className="sbf-links">
                            <li>
                                <Link to="/">
                                    Home
                                    <span>↗</span>
                                </Link>
                            </li>

                            <li>
                                <Link to="/signup">
                                    Create Account
                                    <span>↗</span>
                                </Link>
                            </li>

                            <li>
                                <Link to="/login">
                                    Login
                                    <span>↗</span>
                                </Link>
                            </li>
                        </ul>

                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="sbf-bottom">

                    <p>
                        © {currentYear} <strong>SkillBridge.</strong>
                        {" "}All rights reserved.
                    </p>

                    <p className="sbf-credit">
                        Designed & developed with
                        <span className="sbf-heart"> ♥ </span>
                        by <strong>Sourabh Rathod</strong>
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
