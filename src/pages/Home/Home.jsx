import { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import Statistics from "../../components/Statistics/Statistics";
import Features from "../../components/Features/Features";
import Footer from "../../components/Footer/Footer";

import categories from "../../data/categories";

import "./Home.css";

function Home() {

    const [search, setSearch] = useState("");

    const filteredCategories = categories.filter((category) =>

        category.title
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <>

            <Navbar />

            <Hero />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <section
                id="tools"
                className="cards-section"
            >

                <h2 className="section-title">

                    Explore Categories

                </h2>

                <p className="section-description">

                    Choose a category and explore powerful tools
                    designed to make everyday calculations and
                    conversions fast, accurate, and effortless.

                </p>

                <div className="cards">

                    {

                        filteredCategories.length > 0 ? (

                            filteredCategories.map((category) => (

                                <CategoryCard
                                    key={category.id}
                                    converter={category}
                                />

                            ))

                        ) : (

                            <p className="no-results">

                                No categories found.

                            </p>

                        )

                    }

                </div>

            </section>

            <Statistics />

            <Features />

            <Footer />

        </>

    );

}

export default Home;