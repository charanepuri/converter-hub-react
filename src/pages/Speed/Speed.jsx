import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import speedUnits from "../../data/speedUnits";
import { convertSpeed } from "../../utils/speedConverter";

import "./Speed.css";

function Speed() {

    const [value, setValue] = useState("");

    const [from, setFrom] = useState("meterPerSecond");

    const [to, setTo] = useState("kilometerPerHour");

    const result = convertSpeed(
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
        setFrom("meterPerSecond");
        setTo("kilometerPerHour");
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
            title="Speed Converter"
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
                    options={speedUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) =>
                        setTo(e.target.value)
                    }
                    options={speedUnits}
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

export default Speed;