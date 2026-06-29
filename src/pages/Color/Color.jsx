import ToolCard from "../../components/ToolCard/ToolCard";

import colorTools from "../../data/colorTools";

import "./Color.css";

import PageHeader from "../../components/PageHeader/PageHeader";

function Color() {

    return (

        <main className="color-page">

        <PageHeader title="Color Converter"/>

            <p>

                Choose a color tool

            </p>

            <div className="tool-grid">

                {

                    colorTools.map(tool => (

                        <ToolCard
                            key={tool.id}
                            tool={tool}
                        />

                    ))

                }

            </div>

        </main>

    );

}

export default Color;