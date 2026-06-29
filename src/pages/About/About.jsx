import PageHeader from "../../components/PageHeader/PageHeader";

import "./About.css";

function About() {

    return (

        <main className="about-page">

            <PageHeader/>

            <section className="about-section">

                <h2>
                    Welcome to Converter Hub
                </h2>

                <p>

                    Converter Hub is a modern all-in-one web application
                    designed to simplify everyday calculations and
                    conversions. Instead of using multiple websites,
                    you can access a wide range of useful tools from
                    one convenient platform.

                </p>

            </section>

            <section className="about-section">

                <h2>

                    What You'll Find

                </h2>

                <ul>

                    <li>📏 Unit Converter (7 Tools)</li>

                    <li>💻 Digital Tools (5 Tools)</li>

                    <li>💰 Finance Tools (7 Tools)</li>

                    <li>🎨 Color Tools (4 Tools)</li>

                    <li>📝 Text Tools (5 Tools)</li>

                    <li>🧮 Calculator (5 Tools)</li>

                </ul>

            </section>

            <section className="about-section">

                <h2>

                    Key Features

                </h2>

                <ul>

                    <li>Fast & Responsive</li>

                    <li>Mobile Friendly</li>

                    <li>Modern UI</li>

                    <li>Copy Results</li>

                    <li>Toast Notifications</li>

                    <li>Reusable React Components</li>

                    <li>Easy Navigation</li>

                </ul>

            </section>

            <section className="about-section">

                <h2>

                    Technologies Used

                </h2>

                <div className="tech-grid">

                    <span>React JS</span>

                    <span>JavaScript</span>

                    <span>HTML5</span>

                    <span>CSS3</span>

                    <span>React Router</span>

                    <span>React Icons</span>

                    <span>React Hot Toast</span>

                </div>

            </section>

            <section className="about-section">

                <h2>

                    Project Statistics

                </h2>

                <div className="stats-grid">

                    <div>

                        <h3>30+</h3>

                        <p>Tools</p>

                    </div>

                    <div>

                        <h3>6</h3>

                        <p>Categories</p>

                    </div>

                    <div>

                        <h3>100%</h3>

                        <p>Responsive</p>

                    </div>

                </div>

            </section>

            <section className="about-section">

                <h2>

                    Developer

                </h2>

                <p>

                    Converter Hub was designed and developed by

                    <strong> Charan Teja EPURI </strong>

                    as a portfolio project to showcase modern React
                    development, reusable components, and responsive UI design.

                </p>

            </section>

        </main>

    );

}

export default About;