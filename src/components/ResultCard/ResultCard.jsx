import "./ResultCard.css";

function ResultCard({
    value,
    unit
}) {

    return (

        <div className="result-card">

            <h4>Converted Value</h4>

            <h1>

                {value || "0"}

            </h1>

            <p>

                {unit}

            </p>

        </div>

    );

}

export default ResultCard;