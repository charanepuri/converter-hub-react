import ToolCard from "../../components/ToolCard/ToolCard";

import unitConverters from "../../data/unitConverters";

import "./UnitConverter.css";

import PageHeader from "../../components/PageHeader/PageHeader";

function UnitConverter() {

    return (

        <main className="unit-page">

            <PageHeader title="Unit Converter"/>

            <p>

                Select a converter

            </p>

            <div className="tool-grid">

                {

                    unitConverters.map(tool => (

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

export default UnitConverter;