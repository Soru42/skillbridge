
import { Link } from "react-router-dom";
import "../styles/WelcomeBanner.css";

function WelcomeBanner({ name }) {
    return (
        <section className="welcome-banner card-box">

            {/* Decorative Background */}
            <div className="welcome-decoration welcome-circle-one"></div>
            <div className="welcome-decoration welcome-circle-two"></div>

            {/* Left Content */}
            <div className="welcome-content">

                <span className="welcome-pill">
                    <span className="welcome-status-dot"></span>
                    Career command center
                </span>

                <h1 className="welcome-title">
                    Welcome back,
                    <span className="welcome-name"> {name}!</span>
                </h1>

                <p className="welcome-text">
                    Your career journey is progressing. Let's bridge the gap
                    between your skills and your dream job.
                </p>

                <div className="welcome-buttons">

                    <Link to="/job-matcher" className="btn-main">
                        Analyze a Job
                        <span className="welcome-btn-arrow">→</span>
                    </Link>

                    <Link to="/resume-builder" className="btn-border">
                        Build Your Resume
                    </Link>

                </div>

            </div>

            {/* Right Illustration */}
            <div className="welcome-visual">
                <div className="welcome-image-circle"></div>

                <img
                    src="/welcomeBannerImg.png"
                    alt="Career goal target with checklist"
                    className="welcome-img"
                />
            </div>

        </section>
    );
}

export default WelcomeBanner;
