import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import dpiPpiUnits from "../../data/dpiPpiUnits";

import {
    convertDpiPpi,
} from "../../utils/dpiPpiConverter";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import "./DpiPpi.css";

function DpiPpi() {

    const [value, setValue] = useState("");

    const [from, setFrom] = useState("dpi");

    const [to, setTo] = useState("ppi");

    const result =
        convertDpiPpi(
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

        setFrom("dpi");

        setTo("ppi");

    }

    async function copyResult() {

        try {

            await navigator.clipboard.writeText(
                `${result} ${to.toUpperCase()}`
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
            title="DPI ↔ PPI Converter"
        >

            <InputField
                value={value}
                onChange={(e)=>
                    setValue(
                        e.target.value
                    )
                }
            />

            <div className="unit-grid">

                <UnitSelect
                    value={from}
                    onChange={(e)=>
                        setFrom(
                            e.target.value
                        )
                    }
                    options={dpiPpiUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e)=>
                        setTo(
                            e.target.value
                        )
                    }
                    options={dpiPpiUnits}
                />

            </div>

            <SwapButton
                onSwap={swapUnits}
            />

            <ResultCard
                value={result}
                unit={to.toUpperCase()}
            />

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />

            <FormulaCard
                input={value}
                from={from.toUpperCase()}
                result={result}
                to={to.toUpperCase()}
            />

        </ConverterLayout>

    );

}

export default DpiPpi;