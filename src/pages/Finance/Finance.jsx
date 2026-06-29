import ToolCard from "../../components/ToolCard/ToolCard";

import financeTools from "../../data/financeTools";

import "./Finance.css";

import PageHeader from "../../components/PageHeader/PageHeader";

function Finance() {

    return (

        <main className="finance-page">

        <PageHeader title="Finance Converter"/>

            <p>

                Choose a finance calculator

            </p>

            <div className="tool-grid">

                {

                    financeTools.map(tool => (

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

export default Finance;