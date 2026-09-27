import { useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaHome,
    FaMoon,
    FaSun,
} from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

import "./PageHeader.css";

function PageHeader({ title, description }) {

    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    return (

        <>

            <div className="page-navigation">

                <div className="nav-buttons-left">

                    <button
                        className="back-button"
                        onClick={() => navigate(-1)}
                    >
                        <FaArrowLeft />
                        Back
                    </button>

                    <button
                        className="home-button"
                        onClick={() => navigate("/")}
                    >
                        <FaHome />
                        Home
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

            <h1>{title}</h1>

            <p>{description}</p>

        </>

    );

}

export default PageHeader;