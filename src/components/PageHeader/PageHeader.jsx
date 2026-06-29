import { useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaHome,
} from "react-icons/fa";

import "./PageHeader.css";

function PageHeader({ title, description }) {

    const navigate = useNavigate();

    return (

        <>

            <div className="page-navigation">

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

            <h1>{title}</h1>

            <p>{description}</p>

        </>

    );

}

export default PageHeader;