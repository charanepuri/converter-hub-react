import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import temperatureUnits from "../../data/temperatureUnits";
import { convertTemperature } from "../../utils/temperatureConverter";

import "./Temperature.css";

function Temperature() {
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("celsius");
    const [to, setTo] = useState("fahrenheit");

    const result = convertTemperature(value, from, to);

    function swapUnits() {
        setFrom(to);
        setTo(from);
    }

    function clearAll() {
        setValue("");
        setFrom("celsius");
        setTo("fahrenheit");
    }

    async function copyResult() {
        try {
            await navigator.clipboard.writeText(`${result} ${to}`);
            alert("Result copied successfully!");
        } catch {
            alert("Unable to copy result.");
        }
    }

    return (
        <ConverterLayout title="Temperature Converter">
            <InputField
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />

            <div className="unit-grid">
                <UnitSelect
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    options={temperatureUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    options={temperatureUnits}
                />
            </div>

            <SwapButton onSwap={swapUnits} />

            <ResultCard
                value={result}
                unit={to}
            />

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />

            <FormulaCard
                input={value}
                from={from}
                result={result}
                to={to}
            />
        </ConverterLayout>
    );
}

export default Temperature;