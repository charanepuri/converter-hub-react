import ToolCard from "../../components/ToolCard/ToolCard";
import PageHeader from "../../components/PageHeader/PageHeader";

import calculatorTools from "../../utils/calculatorTools";

import "./Calculator.css";

function Calculator() {

    return (

        <main className="calculator-page">

            <PageHeader
                title="Calculator"
                description="Choose a calculator."
            />

            <div className="tool-grid">

                {

                    calculatorTools.map(tool => (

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

export default Calculator;