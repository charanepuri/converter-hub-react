import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import weightUnits from "../../data/weightUnits";
import { convertWeight } from "../../utils/weightConverter";

import "./Weight.css";

function Weight() {
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("kilogram");
    const [to, setTo] = useState("gram");

    const result = convertWeight(value, from, to);

    function swapUnits() {
        setFrom(to);
        setTo(from);
    }

    function clearAll() {
        setValue("");
        setFrom("kilogram");
        setTo("gram");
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
        <ConverterLayout title="Weight Converter">
            <InputField
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />

            <div className="unit-grid">
                <UnitSelect
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    options={weightUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    options={weightUnits}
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

export default Weight;