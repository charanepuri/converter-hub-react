import ToolCard from "../../components/ToolCard/ToolCard";

import digitalTools from "../../data/digitalTools";

import "./Digital.css";

import PageHeader from "../../components/PageHeader/PageHeader";

function Digital() {

    return (

        <main className="unit-page">

        <PageHeader title="Digital Converter"/>

            <p>

                Choose a tool

            </p>

            <div className="tool-grid">

                {

                    digitalTools.map(tool => (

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

export default Digital;