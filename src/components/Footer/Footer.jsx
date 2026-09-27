import {
    FaGithub,
    FaLinkedin,
    FaGlobe,
    FaFilePdf,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {

    const year = new Date().getFullYear();

    return (

        <footer className="footer">

            <div className="footer-container">

                <h2 className="footer-title">
                    Converter Hub
                </h2>

                <p className="footer-description">

                    © {year} Converter Hub. All rights reserved.

                </p>

                <p className="footer-description">

                    Built with ❤️ by <strong>Charan Teja EPURI</strong> using
                    React.js, JavaScript, HTML5, CSS3, React Router, and other modern web technologies.

                </p>

                <div className="footer-repo-section">

                    <h3 className="footer-section-subtitle">
                        This Repository
                    </h3>

                    <div className="footer-links footer-repo-links">

                        <a
                            href="https://github.com/charanepuri/converter-hub-react"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-repo-btn"
                        >
                            <FaGithub />
                            GitHub Repository
                        </a>

                        <a
                            href={`${import.meta.env.BASE_URL}Converter%20Hub%20Documentation.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-repo-btn"
                        >
                            <FaFilePdf />
                            Documentation
                        </a>

                    </div>

                </div>

                <div className="footer-links">

                    <a
                        href="https://portfolio-site-django.onrender.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGlobe />
                        Django Portfolio
                    </a>

                    <a
                        href="https://github.com/charanepuri"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGithub />
                        GitHub
                    </a>

                    <a
                        href="https://charan-react-portfolio.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGlobe />
                        React Portfolio
                    </a>

                    <a
                        href="https://www.linkedin.com/in/charan-teja-972aa9231"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaLinkedin />
                        LinkedIn
                    </a>

                    <a
                        href="https://flask-developer-dashboard-portfolio.onrender.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGlobe />
                        Flask Portfolio
                    </a>





                </div>

            </div>

        </footer>

    );

}

export default Footer;