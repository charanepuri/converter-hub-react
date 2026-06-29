import ToolCard from "../../components/ToolCard/ToolCard";

import PageHeader from "../../components/PageHeader/PageHeader";

import textTools from "../../data/textTools";

import "./Text.css";

function Text() {

    return (

        <main className="text-page">

            <PageHeader
                title="Text Tools"
                description="Choose a text utility."
            />

            <div className="tool-grid">

                {

                    textTools.map(tool => (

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

export default Text;