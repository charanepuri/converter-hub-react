import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import areaUnits from "../../data/areaUnits";
import { convertArea } from "../../utils/areaConverter";

import "./Area.css";

function Area() {
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("squareMeter");
    const [to, setTo] = useState("squareFoot");

    const result = convertArea(value, from, to);

    function swapUnits() {
        setFrom(to);
        setTo(from);
    }

    function clearAll() {
        setValue("");
        setFrom("squareMeter");
        setTo("squareFoot");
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
        <ConverterLayout title="Area Converter">
            <InputField
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />

            <div className="unit-grid">
                <UnitSelect
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    options={areaUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    options={areaUnits}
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

export default Area;