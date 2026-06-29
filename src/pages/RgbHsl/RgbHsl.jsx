import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    rgbToHsl,
    hslToRgb,
} from "../../utils/rgbHslConverter";

import {

    useToast,

} from "../../components/Toast/ToastContext";

import toast from "react-hot-toast";

import "./RgbHsl.css";

function RgbHsl() {

    const [r, setR] = useState(37);
    const [g, setG] = useState(99);
    const [b, setB] = useState(235);

    const [h, setH] = useState(217);
    const [s, setS] = useState(83);
    const [l, setL] = useState(53);

    const preview =
        `rgb(${r},${g},${b})`;

    function convertToHsl() {

        const result =
            rgbToHsl(
                Number(r),
                Number(g),
                Number(b)
            );

        setH(result.h);
        setS(result.s);
        setL(result.l);

    }

    function convertToRgb() {

        const result =
            hslToRgb(
                Number(h),
                Number(s),
                Number(l)
            );

        setR(result.r);
        setG(result.g);
        setB(result.b);

    }

    function clearAll() {

        setR("");
        setG("");
        setB("");

        setH("");
        setS("");
        setL("");

    }

    async function copyResult() {

        await navigator.clipboard.writeText(

`RGB(${r}, ${g}, ${b})

HSL(${h}, ${s}%, ${l}%)`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout
            title="RGB ↔ HSL Converter"
        >

            <div
                className="color-preview"
                style={{
                    background: preview,
                }}
            />

            <h3>

                RGB

            </h3>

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
                onClick={convertToHsl}
            >

                RGB → HSL

            </button>

            <h3>

                HSL

            </h3>

            <div className="grid3">

                <input
                    type="number"
                    value={h}
                    onChange={(e)=>
                        setH(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={s}
                    onChange={(e)=>
                        setS(e.target.value)
                    }
                />

                <input
                    type="number"
                    value={l}
                    onChange={(e)=>
                        setL(e.target.value)
                    }
                />

            </div>

            <button
                className="convert-btn"
                onClick={convertToRgb}
            >

                HSL → RGB

            </button>

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />

        </ConverterLayout>

    );

}

export default RgbHsl;