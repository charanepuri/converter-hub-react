import { useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaHome,
} from "react-icons/fa";

import "./ConverterLayout.css";

function ConverterLayout({

    title,

    children,

}) {

    const navigate = useNavigate();

    return (

        <main className="converter-layout">

            <div className="navigation-buttons">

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