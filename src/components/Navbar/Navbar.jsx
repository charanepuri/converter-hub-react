import { Link } from "react-router-dom";

import "./Navbar.css";

import {
    FaMoon,
    FaSun,
    FaHome,
    FaInfoCircle,
} from "react-icons/fa";

import { useTheme } from "../../context/ThemeContext";

import logo from "../../assets/converter-hub-logo.png";

function Navbar() {

    const {
        theme,
        toggleTheme,
    } = useTheme();

    return (

        <nav className="navbar">

            <Link
                to="/"
                className="logo"
            >

                <img
                    src={logo}
                    alt="Converter Hub"
                    className="logo-image"
                />

                <div className="logo-text">

                    <h2>

                        Converter Hub

                    </h2>

                    <span>

                        33+ Smart Tools

                    </span>

                </div>

            </Link>

            <div className="nav-links">

                <Link
                    to="/"
                    className="nav-link"
                >

                    <FaHome />

                    <span>

                        Home

                    </span>

                </Link>

                <Link
                    to="/about"
                    className="nav-link"
                >

                    <FaInfoCircle />

                    <span>

                        About

                    </span>

                </Link>

            </div>

            <button
                className="theme-btn"
                onClick={toggleTheme}
                title="Toggle Theme"
            >

                {

                    theme === "light"

                        ? <FaMoon />

                        : <FaSun />

                }

            </button>

        </nav>

    );

}

export default Navbar;