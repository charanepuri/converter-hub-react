import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import InputField from "../../components/InputField/InputField";

import UnitSelect from "../../components/UnitSelect/UnitSelect";

import ResultCard from "../../components/ResultCard/ResultCard";

import SwapButton from "../../components/SwapButton/SwapButton";

import ActionButtons from "../../components/ActionButtons/ActionButtons";

import FormulaCard from "../../components/FormulaCard/FormulaCard";

import lengthUnits from "../../data/lengthUnits";

import { convertLength } from "../../utils/lengthConverter";

import "./Length.css";

function Length(){

const [value,setValue]=useState("");

const [from,setFrom]=useState("meter");

const [to,setTo]=useState("kilometer");

const result=convertLength(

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

setFrom("meter");

setTo("kilometer");

}

function copyResult(){

navigator.clipboard.writeText(

`${result} ${to}`

);

alert("Copied!");

}

return(

<ConverterLayout

title="Length Converter"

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

onChange={(e)=>setFrom(e.target.value)}

options={lengthUnits}

/>

<UnitSelect

value={to}

onChange={(e)=>setTo(e.target.value)}

options={lengthUnits}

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

)

}

export default Length;