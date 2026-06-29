import { useNavigate } from "react-router-dom";

import "./Hero.css";

function Hero() {

    const navigate = useNavigate();

    const handleExplore = () => {

        const section = document.getElementById("tools");

        if (section) {

            section.scrollIntoView({

                behavior: "smooth",

            });

        }

    };

    return (

        <section className="hero">

            <h1>

                All Your <span>Converters</span>

                <br />

                In One Place

            </h1>

            <p>

                Convert units, calculate finances, transform colors,
                analyze text, and use powerful digital tools—all in one
                fast, modern, and responsive application.

            </p>

            <div className="hero-buttons">

                <button
                    className="hero-btn"
                    onClick={handleExplore}
                >

                    Explore Tools

                </button>

                <button
                    className="hero-btn secondary"
                    onClick={() => navigate("/about")}
                >

                    Learn More

                </button>

            </div>

        </section>

    );

}

export default Hero;