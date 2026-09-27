import { useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaHome,
    FaMoon,
    FaSun,
} from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

import "./ConverterLayout.css";

function ConverterLayout({

    title,

    children,

}) {

    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    return (

        <main className="converter-layout">

            <div className="navigation-buttons">

                <div className="nav-buttons-left">

                    <button
                        className="back-button"
                        onClick={() => navigate(-1)}
                    >

                        <FaArrowLeft />

                        <span>

                            Back

                        </span>

                    </button>

                    <button
                        className="home-button"
                        onClick={() => navigate("/")}
                    >

                        <FaHome />

                        <span>

                            Home

                        </span>

                    </button>

                </div>

                <button
                    className="theme-btn"
                    onClick={toggleTheme}
                    title="Toggle Theme"
                    aria-label="Toggle Theme"
                >
                    {theme === "light" ? <FaMoon /> : <FaSun />}
                </button>

            </div>

            <h1 className="converter-title">

                {title}

            </h1>

            <div className="converter-content">

                {children}

            </div>

        </main>

    );

}

export default ConverterLayout;