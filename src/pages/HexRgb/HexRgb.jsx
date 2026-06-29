import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";
import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {
    hexToRgb,
    rgbToHex,
} from "../../utils/hexRgbConverter";

import "./HexRgb.css";

import toast from "react-hot-toast";

function HexRgb() {

    const [hex, setHex] = useState("#2563EB");

    const rgb = hexToRgb(hex);

    const [r, setR] = useState(37);
    const [g, setG] = useState(99);
    const [b, setB] = useState(235);

    function convertHex() {

        const result = hexToRgb(hex);

        if (!result) {

toast.error(
    "Invalid HEX Color"
);

            return;

        }

        setR(result.r);
        setG(result.g);
        setB(result.b);

    }

    function convertRgb() {

        setHex(
            rgbToHex(r, g, b)
        );

    }

    function clearAll() {

        setHex("");

        setR("");

        setG("");

        setB("");

    }

    async function copyResult() {

        await navigator.clipboard.writeText(

`${hex}

RGB(${r}, ${g}, ${b})`

        );

        alert("Copied!");

    }

    return (

        <ConverterLayout
            title="HEX ↔ RGB Converter"
        >

            <div className="color-preview"

                style={{
                    background: hex || "#ffffff",
                }}

            />

            <div className="input-group">

                <label>

                    HEX

                </label>

                <input
                    value={hex}
                    onChange={(e)=>
                        setHex(
                            e.target.value
                        )
                    }
                />

            </div>

            <button
                className="convert-btn"
                onClick={convertHex}
            >

                HEX → RGB

            </button>

            <div className="rgb-grid">

                <div>

                    <label>R</label>

                    <input
                        type="number"
                        value={r}
                        onChange={(e)=>
                            setR(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div>

                    <label>G</label>

                    <input
                        type="number"
                        value={g}
                        onChange={(e)=>
                            setG(
                                e.target.value
                            )
                        }
                    />

                </div>

                <div>

                    <label>B</label>

                    <input
                        type="number"
                        value={b}
                        onChange={(e)=>
                            setB(
                                e.target.value
                            )
                        }
                    />

                </div>

            </div>

            <button
                className="convert-btn"
                onClick={convertRgb}
            >

                RGB → HEX

            </button>

            <ActionButtons
                onCopy={copyResult}
                onClear={clearAll}
            />

        </ConverterLayout>

    );

}

export default HexRgb;