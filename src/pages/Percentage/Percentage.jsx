import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    percentageOfNumber,
    whatPercentage,
    percentageIncrease,
    percentageDecrease,
} from "../../utils/percentageCalculator";

import "./Percentage.css";

function Percentage() {
    const [mode, setMode] = useState("of");

    const [value1, setValue1] = useState("");

    const [value2, setValue2] = useState("");

    let result = "";

    switch (mode) {
        case "of":
            result = percentageOfNumber(value1, value2);
            break;

        case "what":
            result = whatPercentage(value1, value2);
            break;

        case "increase":
            result = percentageIncrease(value1, value2);
            break;

        case "decrease":
            result = percentageDecrease(value1, value2);
            break;

        default:
            result = "";
    }

    function clearAll() {
        setValue1("");
        setValue2("");
    }

    async function copyResult() {
        try {
            await navigator.clipboard.writeText(result);
            alert("Copied!");
        } catch {
            alert("Unable to copy.");
        }
    }

    return (
        <ConverterLayout title="Percentage Calculator">
            <select
                className="mode-select"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
            >
                <option value="of">
                    Percentage of a Number
                </option>

                <option value="what">
                    What Percentage?
                </option>

                <option value="increase">
                    Percentage Increase
                </option>

                <option value="decrease">
                    Percentage Decrease
                </option>
            </select>

            <input
                type="number"
                placeholder="First Value"
                value={value1}
                onChange={(e) =>
                    setValue1(e.target.value)
                }
            />

            <input
                type="number"
                placeholder="Second Value"
                value={value2}
                onChange={(e) =>
                    setValue2(e.target.value)
                }
            />

            <div className="percentage-result">

                <h2>Result</h2>

                <h1>

                    {result || "--"}

                    {result !== "" ? "%" : ""}

                </h1>

            </div>

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />
        </ConverterLayout>
    );
}

export default Percentage;