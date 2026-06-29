import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";
import toast from "react-hot-toast";

import bitByteUnits from "../../data/bitByteUnits";
import { convertBitByte } from "../../utils/bitByteConverter";



import {

    useToast,

} from "../../components/Toast/ToastContext";


import "./BitByte.css";

function BitByte() {

    const [value, setValue] = useState("");

    const [from, setFrom] = useState("byte");

    const [to, setTo] = useState("bit");

    const result = convertBitByte(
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
        setFrom("byte");
        setTo("bit");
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
            title="Bit ↔ Byte Converter"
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
                    options={bitByteUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e) =>
                        setTo(e.target.value)
                    }
                    options={bitByteUnits}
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

export default BitByte;