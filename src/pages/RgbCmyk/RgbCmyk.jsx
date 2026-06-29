import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    rgbToCmyk,
    cmykToRgb,
} from "../../utils/rgbCmykConverter";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import "./RgbCmyk.css";

function RgbCmyk() {

    const [r, setR] = useState(37);
    const [g, setG] = useState(99);
    const [b, setB] = useState(235);

    const [c, setC] = useState(84);
    const [m, setM] = useState(58);
    const [y, setY] = useState(0);
    const [k, setK] = useState(8);

    const preview =
        `rgb(${r},${g},${b})`;

    function convertToCmyk() {

        const result =
            rgbToCmyk(r, g, b);

        setC(result.c);
        setM(result.m);
        setY(result.y);
        setK(result.k);

    }

    function convertToRgb() {

        const result =
            cmykToRgb(c, m, y, k);

        setR(result.r);
        setG(result.g);
        setB(result.b);

    }

    function clearAll() {

        setR("");
        setG("");
        setB("");

        setC("");
        setM("");
        setY("");
        setK("");

    }

    async function copyResult() {

        await navigator.clipboard.writeText(

`RGB(${r}, ${g}, ${b})

CMYK(${c}%, ${m}%, ${y}%, ${k}%)`

        );

 toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="RGB ↔ CMYK Converter"
        >

            <div
                className="color-preview"
                style={{
                    background: preview,
                }}
            />

            <h3>RGB</h3>

            <div className="grid3">

                <input
                    type="number"
                    value={r}
                    onChange={(e)=>
                        setR(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={g}
                    onChange={(e)=>
                        setG(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={b}
                    onChange={(e)=>
                        setB(e.target.value)
                    }
                />

            </div>

            <button
                className="convert-btn"
                onClick={convertToCmyk}
            >

                RGB → CMYK

            </button>

            <h3>CMYK</h3>

            <div className="grid4">

                <input
                    type="number"
                    value={c}
                    onChange={(e)=>
                        setC(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={m}
                    onChange={(e)=>
                        setM(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={y}
                    onChange={(e)=>
                        setY(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={k}
                    onChange={(e)=>
                        setK(e.target.value)
                    }
                />

            </div>

            <button
                className="convert-btn"
                onClick={convertToRgb}
            >

                CMYK → RGB

            </button>

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />

        </ConverterLayout>

    );

}

export default RgbCmyk;