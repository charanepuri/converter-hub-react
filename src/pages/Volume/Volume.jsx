import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import volumeUnits from "../../data/volumeUnits";
import { convertVolume } from "../../utils/volumeConverter";

import "./Volume.css";

function Volume() {

    const [value, setValue] = useState("");

    const [from, setFrom] = useState("liter");

    const [to, setTo] = useState("milliliter");

    const result = convertVolume(
        value,
        from,
        to
    );

    function swapUnits() {
        setFrom(to);
        setTo(from);
    }

    function clearAll() {
        setValue("");
        setFrom("liter");
        setTo("milliliter");
    }

    async function copyResult() {

        try {

            await navigator.clipboard.writeText(
                `${result} ${to}`
            );

            alert("Result copied successfully!");

        } catch {

            alert("Unable to copy.");

        }

    }

    return (

        <ConverterLayout
            title="Volume Converter"
        >

            <InputField
                value={value}
                onChange={(e) =>
                    setValue(e.target.value)
                }
            />

            <div className="unit-grid">

                <UnitSelect
                    value={from}
                    onChange={(e) =>
                        setFrom(e.target.value)
                    }
                    options={volumeUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) =>
                        setTo(e.target.value)
                    }
                    options={volumeUnits}
                />

            </div>

            <SwapButton
                onSwap={swapUnits}
            />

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

export default Volume;