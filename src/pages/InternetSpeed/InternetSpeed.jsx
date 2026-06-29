import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import internetSpeedUnits from "../../data/internetSpeedUnits";
import { convertInternetSpeed } from "../../utils/internetSpeedConverter";
import toast from "react-hot-toast";

import {

    useToast,

} from "../../components/Toast/ToastContext";



import "./InternetSpeed.css";

function InternetSpeed() {

    const [value, setValue] = useState("");

    const [from, setFrom] = useState("mbps");

    const [to, setTo] = useState("MBps");

    const result = convertInternetSpeed(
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
        setFrom("mbps");
        setTo("MBps");
    }

    async function copyResult() {

        try {

            await navigator.clipboard.writeText(
                `${result} ${to}`
            );

toast.success(
    "Result copied successfully!"
);

        } catch {

toast.error(
    "Unable to copy result"
);

        }

    }

    return (

        <ConverterLayout
            title="Internet Speed Converter"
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
                    options={internetSpeedUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) =>
                        setTo(e.target.value)
                    }
                    options={internetSpeedUnits}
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

export default InternetSpeed;