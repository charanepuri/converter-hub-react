import { useState } from "react";

import ConverterLayout from "../../components/ConverterLayout/ConverterLayout";

import ActionButtons from "../../components/ActionButtons/ActionButtons";

import {

    useToast,

} from "../../components/Toast/ToastContext";


import toast from "react-hot-toast";

import {

    getColorDetails,

    randomColor,

} from "../../utils/colorPickerUtils";

import "./ColorPicker.css";

function ColorPicker() {

    const [color, setColor] =

        useState("#2563EB");

    const details =

        getColorDetails(color);

    function clearAll() {

        setColor("#FFFFFF");

    }

    function generateRandom() {

        setColor(randomColor());

    }

    async function copyResult() {

        await navigator.clipboard.writeText(

`HEX : ${details.hex}

RGB : ${details.rgb.r}, ${details.rgb.g}, ${details.rgb.b}

HSL : ${details.hsl.h}, ${details.hsl.s}%, ${details.hsl.l}%`

        );

toast.success(
    "Result copied successfully!"
);

    }

    return (

        <ConverterLayout

            title="Color Picker"

        >

            <div

                className="picker-preview"

                style={{

                    background: color,

                }}

            />

            <input

                className="picker"

                type="color"

                value={color}

                onChange={(e)=>

                    setColor(

                        e.target.value

                    )

                }

            />

            <div className="color-info">

                <div>

                    <span>

                        HEX

                    </span>

                    <strong>

                        {details.hex}

                    </strong>

                </div>

                <div>

                    <span>

                        RGB

                    </span>

                    <strong>

                        {details.rgb.r},

                        {" "}

                        {details.rgb.g},

                        {" "}

                        {details.rgb.b}

                    </strong>

                </div>

                <div>

                    <span>

                        HSL

                    </span>

                    <strong>

                        {details.hsl.h}°,

                        {" "}

                        {details.hsl.s}%,

                        {" "}

                        {details.hsl.l}%

                    </strong>

                </div>

            </div>

            <button

                className="random-btn"

                onClick={generateRandom}

            >

                🎲 Random Color

            </button>

            <ActionButtons

                onCopy={copyResult}

                onClear={clearAll}

            />

        </ConverterLayout>

    );

}

export default ColorPicker;