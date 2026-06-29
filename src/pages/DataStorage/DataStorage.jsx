import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import InputField from "../../components/InputField/InputField";
import UnitSelect from "../../components/UnitSelect/UnitSelect";
import SwapButton from "../../components/SwapButton/SwapButton";
import ResultCard from "../../components/ResultCard/ResultCard";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import FormulaCard from "../../components/FormulaCard/FormulaCard";

import "./DataStorage.css";

import dataStorageUnits from "../../data/dataStorageUnits";

import { convertStorage } from "../../utils/dataStorageConverter";

function DataStorage(){

    const [value,setValue]=useState("");

    const [from,setFrom]=useState("mb");

    const [to,setTo]=useState("gb");

    const result=convertStorage(
        value,
        from,
        to
    );

    function swapUnits(){

        setFrom(to);

        setTo(from);

    }

    function clearAll(){

        setValue("");

        setFrom("mb");

        setTo("gb");

    }

    async function copyResult(){

        await navigator.clipboard.writeText(
            `${result} ${to}`
        );

        alert("Copied Successfully");

    }

    return(

        <ConverterLayout
            title="Data Storage Converter"
        >

            <InputField
                value={value}
                onChange={(e)=>
                    setValue(e.target.value)
                }
            />

            <div className="unit-grid">

                <UnitSelect
                    value={from}
                    onChange={(e)=>
                        setFrom(e.target.value)
                    }
                    options={dataStorageUnits}
                />

                <UnitSelect
                    value={to}
                    onChange={(e)=>
                        setTo(e.target.value)
                    }
                    options={dataStorageUnits}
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

export default DataStorage;