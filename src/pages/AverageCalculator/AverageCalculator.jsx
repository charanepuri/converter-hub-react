import { useState } from "react";

import toast from "react-hot-toast";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import { calculateAverage } from "../../utils/averageCalculator";

import "./AverageCalculator.css";

function AverageCalculator() {

    const [numbers, setNumbers] =
        useState("");

    
    const result =
        calculateAverage(numbers);

    async function copyResult() {

        if (!result) {

            toast.error("Nothing to copy");

            return;

        }

        await navigator.clipboard.writeText(

`Numbers : ${numbers}

Count : ${result.count}

Sum : ${result.sum}

Average : ${result.average.toFixed(2)}

Highest : ${result.highest}

Lowest : ${result.lowest}`

        );

        toast.success(
            "Copied Successfully"
        );

    }

    function clearAll() {

        setNumbers("");

        toast.success(
            "Cleared Successfully"
        );

    }

    return (

        <ConverterLayout
            title="Average Calculator"
        >

            <div className="input-group">

                <label>

                    Enter Numbers

                </label>

                <textarea

                    rows="5"

                    placeholder="10,20,30,40,50"

                    value={numbers}

                    onChange={(e)=>

                        setNumbers(
                            e.target.value
                        )

                    }

                />

            </div>

            {

                result && (

                    <div className="result-card">

                        <div>

                            <span>

                                Total Numbers

                            </span>

                            <strong>

                                {result.count}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Sum

                            </span>

                            <strong>

                                {result.sum}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Average

                            </span>

                            <strong>

                                {result.average.toFixed(2)}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Highest

                            </span>

                            <strong>

                                {result.highest}

                            </strong>

                        </div>

                        <div>

                            <span>

                                Lowest

                            </span>

                            <strong>

                                {result.lowest}

                            </strong>

                        </div>

                    </div>

                )

            }

            <ActionButtons

                onCopy={copyResult}

                onClear={clearAll}

            />

        </ConverterLayout>

    );

}

export default AverageCalculator;